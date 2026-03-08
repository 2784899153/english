import { serverApi, type Response } from "..";
import type { WordQuery, WordList } from "@en/common/work";

export const getWorkBookList = (
  params: WordQuery
): Promise<Response<WordList>> => {
  return serverApi.get("/work-book", {
    params,
  }) as Promise<Response<WordList>>;
};
