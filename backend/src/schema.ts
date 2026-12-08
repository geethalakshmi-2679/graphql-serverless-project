export const typeDefs = `
  type Employee {
    id: ID!
    name: String!
    email: String!
    role: String!
  }

  type Query {
    employees: [Employee!]!
    employee(id: ID!): Employee
  }

  type Mutation {
    addEmployee(name: String!, email: String!, role: String!): Employee!
    updateEmployee(id: ID!, name: String!): Employee!
  }

  type Subscription {
    employeeAdded: Employee!
  }
`;
