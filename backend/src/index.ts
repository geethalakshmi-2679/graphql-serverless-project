import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";

const app = express();

const server = new ApolloServer({
  typeDefs,
  resolvers
});

async function startServer() {
  await server.start();

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use(
    "/",
    cors(),
    express.json(),
    expressMiddleware(server)
  );

  app.listen(4000, "0.0.0.0", () => {
    console.log("GraphQL Server ready on port 4000");
    console.log("Health endpoint ready at /health");
  });
}

startServer();
