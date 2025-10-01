// data.js
export const users = [
  { id: "1", name: "merve", username: "merveh", eventId: ["2", "4"] },
  { id: "2", name: "enes", username: "enesy", eventId: ["1", "2", "3", "4"] },
  { id: "3", name: "meryem", username: "meryemz", eventId: ["1", "2"] },
];

export const events = [
  { id: "1", title: "halloween", locationId: "1", usersId: ["2", "3"] },
  { id: "2", title: "christmas", locationId: "2", usersId: ["1", "2", "3"] },
  { id: "3", title: "birthday", locationId: "3", usersId: ["2"] },
  { id: "4", title: "wedding", locationId: "4", usersId: ["1", "2"] },
];

export const locations = [
  { id: "1", name: "missisipi" },
  { id: "2", name: "georgia" },
  { id: "3", name: "istanbul" },
  { id: "4", name: "izmir" },
];
