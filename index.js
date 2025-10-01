import { ApolloServer, gql } from "apollo-server";
import { users, events, locations } from "./data.js";
import { nanoid } from "nanoid";

// Schema
const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    username: String!
    events: [Event!]!
  }

  type Event {
    id: ID!
    title: String!
    location: Location!
    users: [User!]!
  }

  type Location {
    id: ID!
    name: String!
    events: [Event!]!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
    events: [Event!]!
    event(id: ID!): Event
    locations: [Location!]!
    location(id: ID!): Location
  }
 type Mutation {
  addEvent(title: String!, locationId: ID!, userIds: [ID!]!): Event!
  addUser(name: String!, username: String!): User!
  addLocation(name: String!): Location!
  deleteEvent(id: ID!): Event
  deleteUser(id: ID!): User
  deleteLocation(id: ID!): Location
  updateEvent(id: ID!, title: String, locationId: ID, userIds: [ID!]): Event
  updateUser(id: ID!, name: String, username: String): User
  updateLocation(id: ID!, name: String): Location
}

`;

const resolvers = {
  Query: {
    users: () => users,
    user: (_, { id }) => users.find((u) => u.id === id),
    events: () => events,
    event: (_, { id }) => events.find((e) => e.id === id),
    locations: () => locations,
    location: (_, { id }) => locations.find((l) => l.id === id),
  },

  User: {
    events: (parent) => events.filter((e) => parent.eventId.includes(e.id)),
  },

  Event: {
    location: (parent) => locations.find((l) => l.id === parent.locationId),
    users: (parent) => users.filter((u) => parent.usersId.includes(u.id)),
  },

  Location: {
    events: (parent) => events.filter((e) => e.locationId === parent.id),
  },
 Mutation: {
  addEvent: (_, { title, locationId, userIds }) => {
    const newEvent = {
      id: nanoid(),
      title,
      locationId,
      usersId: userIds
    };
    events.push(newEvent);
    return newEvent;
  },

  addUser: (_, { name, username }) => {
    const newUser = {
      id: nanoid(),
      name,
      username,
      eventId: []
    };
    users.push(newUser);
    return newUser;
  },

  addLocation: (_, { name }) => {
    const newLocation = {
      id: nanoid(),
      name
    };
    locations.push(newLocation);
    return newLocation;
  },

  deleteEvent: (_, { id }) => {
    const index = events.findIndex((e) => e.id === id);
    if (index === -1) return null;
    const deleted = events[index];
    events.splice(index, 1);
    return deleted;
  },

  deleteUser: (_, { id }) => {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;
    const deleted = users[index];
    users.splice(index, 1);
    return deleted;
  },

  deleteLocation: (_, { id }) => {
    const index = locations.findIndex((l) => l.id === id);
    if (index === -1) return null;
    const deleted = locations[index];
    locations.splice(index, 1);
    return deleted;
  },
 updateEvent: (_, { id, title, locationId, userIds }) => {
    const event = events.find((e) => e.id === id);
    if (!event) return null;

    if (title !== undefined) event.title = title;
    if (locationId !== undefined) event.locationId = locationId;
    if (userIds !== undefined) event.usersId = userIds;

    return event;
  },

  updateUser: (_, { id, name, username }) => {
    const user = users.find((u) => u.id === id);
    if (!user) return null;

    if (name !== undefined) user.name = name;
    if (username !== undefined) user.username = username;

    return user;
  },

  updateLocation: (_, { id, name }) => {
    const location = locations.find((l) => l.id === id);
    if (!location) return null;

    if (name !== undefined) location.name = name;

    return location;
  }
}

};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});
