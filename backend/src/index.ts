
import express from "express";
import cors from "cors";
import { createServer } from "http";
import { WebSocketServer } from "ws";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { useServer } from "graphql-ws/use/ws";

import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";

const app = express();
const httpServer = createServer(app);

const schema = makeExecutableSchema({
  typeDefs,
  resolvers
});

const server = new ApolloServer({
  schema
});

const wsServer = new WebSocketServer({
  server: httpServer,
  path: "/"
});

useServer({ schema }, wsServer);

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

  httpServer.listen(4000, "0.0.0.0", () => {
    console.log("GraphQL HTTP server ready on port 4000");
    console.log("GraphQL WebSocket server ready on port 4000");
    console.log("Health endpoint ready at /health");
  });
}

startServer();
