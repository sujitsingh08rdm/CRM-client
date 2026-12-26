import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { useEffect, useState } from "react";
import { PIPELINE_STAGES } from "../../../libs/constants";
import fetcher from "../../../libs/fetcher";
import useSWR from "swr";
import FullScreenLoader from "../../../components/FullScreenLoader";
import NoDataFound from "../../../components/NoDataFound";
import PageHeader from "../../../components/PageHeader";
import { currency } from "../../../libs/utils";
import StatsTile from "../../../components/StatsTile";
import { DollarSign, Layers, Target, TrendingUp } from "lucide-react";
import PipelineColumns from "./PipelineColumns";
import PipelineLeadCard from "./PipelineLeadCard";
import { useRef } from "react";
import httpRequest from "../../../libs/http-request";
import { toast } from "sonner";

type Board = Record<string, any>;

interface ReorderUpdate {
  id: string;
  status: string;
  order: number;
}

const toBoard = (leads: any) => {
  const board: Board = Object.fromEntries(
    PIPELINE_STAGES.map((stage) => [stage, []]),
  );
  for (const lead of leads) {
    (board[lead.status] || board.new).push(lead);
  }
  return board;
};

const Pipeline = () => {
  const { data, isLoading, error } = useSWR(["/api/leads", {}], fetcher);
  const [board, setBoard] = useState<Board | null>(null);
  const snapshot = useRef<Board | null>(null);

  const [activeId, setActiveId] = useState<string | number | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  useEffect(() => {
    if (data?.leads) {
      setBoard(toBoard(data?.leads));
    } else {
      setBoard(toBoard([]));
    }
  }, [data]);

  if (isLoading) {
    return <FullScreenLoader />;
  }
  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={JSON.stringify(error.message)}
      />
    );
  }

  const handleDragEnd = async ({ active, over }: any) => {
    setActiveId(null);

    if (!over || !board) {
      setBoard(snapshot.current);
      return;
    }

    const stage = findContainer(over.id);

    if (!stage) return;

    const items = board[stage];

    const oldIdx = items.findIndex((l: any) => l._id === active.id);
    const newIdx = items.findIndex((l: any) => l._id === over.id);

    const reordered =
      oldIdx !== -1 && newIdx !== -1 ? arrayMove(items, oldIdx, newIdx) : items;

    const next: Board = {
      ...board,
      [stage]: reordered,
    };

    setBoard(next);

    const updates: ReorderUpdate[] = [];

    PIPELINE_STAGES.forEach((s) => {
      next[s].forEach((l: any, order: any) => {
        updates.push({
          id: l._id,
          status: s,
          order,
        });
      });
    });

    try {
      await httpRequest.patch("/api/leads/reorder", { updates });
    } catch (error) {
      setBoard(snapshot.current);
      toast.error("Could not save pipeline. Changes undone.");
    }
  };
  const findContainer = (id: any) => {
    if (!board) {
      return undefined;
    }
    if (id in board) return id;
    return PIPELINE_STAGES.find((s) => board[s].some((l: any) => l._id === id));
  };

  const handleDragOver = ({ active, over }: any) => {
    if (!over) return;
    const from = findContainer(active.id);
    const to = findContainer(over.id);
    if (!from || !to || from === to) return;
    setBoard((prev) => {
      if (!prev) {
        return;
      }
      const fromItems = [...prev[from]];
      const toItems = [...prev[to]];
      const idx = fromItems.findIndex((l) => l._id === active.id);
      if (idx === -1) return prev;
      const [moved] = fromItems.splice(idx, 1);
      const overIdx = toItems.findIndex((l) => l._id === over.id);
      toItems.splice(overIdx === -1 ? toItems.length : overIdx, 0, {
        ...moved,
        status: to,
      });
      return { ...prev, [from]: fromItems, [to]: toItems };
    });
  };

  // KPI Computations
  const allLeads = Object.values(board || {}).flat();
  const totalValue = allLeads.reduce((acc, curr) => {
    return acc + curr.value || 0;
  }, 0);
  const openDeals = allLeads.filter(
    (lead) => lead.status !== "Won" && lead.status !== "Lost",
  );
  const wonLeads = allLeads.filter((lead) => lead.status === "Won");
  const wonValue = wonLeads.reduce((acc, curr) => acc + (curr.value || 0), 0);
  const closedCount = wonLeads.length + (board?.Lost?.length || 0);
  const winRate =
    closedCount > 0 ? Math.round((wonLeads.length / closedCount) * 100) : 0;

  const activeLead = activeId
    ? Object.values(board || {})
        .flat()
        .find((l) => l._id === activeId)
    : null;

  return (
    <div className="space-y-4">
      {/* page header */}
      <PageHeader
        title="Pipeline"
        subtitle={`${allLeads.length} leads · ${currency(totalValue)} in play`}
      />
      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Cards */}
        <StatsTile
          label="Total Pipeline"
          value={currency(totalValue)}
          icon={DollarSign}
        />
        <StatsTile label="Open deals" value={openDeals.length} icon={Layers} />
        <StatsTile label="Won Value" value={currency(wonValue)} icon={Target} />
        <StatsTile label="Win rate" value={`${winRate}%`} icon={TrendingUp} />
      </div>
      {/* columns */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={({ active }) => {
          snapshot.current = board;
          setActiveId(active.id);
        }}
        onDragCancel={() => {
          setBoard(snapshot.current);
          setActiveId(null);
        }}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4">
          {PIPELINE_STAGES.map((stage) => (
            <PipelineColumns
              stage={stage}
              key={stage}
              leads={board?.[stage] || []}
            />
          ))}
        </div>
        <DragOverlay>
          {activeLead ? <PipelineLeadCard lead={activeLead} overlay /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default Pipeline;
