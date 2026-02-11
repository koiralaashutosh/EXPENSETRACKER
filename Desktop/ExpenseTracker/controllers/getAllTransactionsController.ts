import { Request, Response } from "express";
import Transaction from "../models/transactionmodel";

const getAllTransactions = async (req: Request, res: Response) => {
  try {
    const transactions = await Transaction.find();
    res
      .status(200)
      .json({ total_transactions: transactions.length, data: transactions });
  } catch (error) {
    res.status(500).json({ message: "Error fetching transactions" });
  }
};

export default getAllTransactions;
