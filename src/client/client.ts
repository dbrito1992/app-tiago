
import { api } from "../../src/lib";

import { Swagger } from "./swagger_client";
import { createClient } from "./create-client-swagger";

export const { client } = createClient<Swagger>({
  fetcher: api as any,
} as any);
