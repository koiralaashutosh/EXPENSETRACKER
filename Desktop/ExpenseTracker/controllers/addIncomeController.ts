import { Request, Response } from "express";
import Transaction from "../models/transactionmodel";

const addIncomeController = async (req: Request, res: Response) => {
  const { amount, description } = req.body;

  if (!amount || !description) {
    return res
      .status(400)
      .json({ message: "Amount and description are required." });
  }

  try {
    const newTransaction = await Transaction.create({
      amount,
      description,
      type: "income",
    });
    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(500).json({ message: "Error adding income" });
  }
};

export default addIncomeController;
