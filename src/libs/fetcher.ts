import httpRequest from "./http-request";

const fetcher = async ([url, params]: [string, Record<string, any>]) => {
  const { data } = await httpRequest.get(url, { params });
  return data;
};

export default fetcher;
