import express from "express";
import mongoose from "mongoose";
import getAllTransactions from "./controllers/getAllTransactionsController";
import addIncomeController from "./controllers/addIncomeController";
import addExpenseController from "./controllers/addExpenseController";
import deleteTransactionController from "./controllers/deleteTransactionController";
require("dotenv").config();

const server = express();

server.use(express.json());

server.listen(8000, async () => {
  console.log("Server started successfully!");

  await mongoose.connect(String(process.env.MONGO_URL));

  console.log("Database connected successfully!");
});

server.get("/api/transactions", getAllTransactions);
server.post("/api/transactions/addIncome", addIncomeController);
server.post("/api/transactions/addExpense", addExpenseController);
server.delete("/api/transactions/:id", deleteTransactionController);
