import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import cors from 'cors';

async function init() {
  const app = express();
  const PORT = Number(process.env.PORT) || 8000;

  const gqlServer = new ApolloServer({
    typeDefs: `#graphql
      type Query {
        hello: String
        say(name: String): String
      }
    `,     // Schema
    resolvers: {
      Query: {
        hello: () => "Hello GraphQL 🚀",
        say: (_, {name}: {name: string}) => `Hey ${name}, How are you?`,
      },
    },
    introspection: true,
  });

  await gqlServer.start();

  app.get('/', (_req, res) => {
    res.json({ message: 'Server is up and running!' });
  });

  app.use(cors());

  app.use(
    "/graphql",
    express.json(),
    expressMiddleware(gqlServer)
  );

  app.listen(PORT, () =>
    console.log(`🚀 Server running at http://localhost:${PORT}/graphql`)
  );
}

init();