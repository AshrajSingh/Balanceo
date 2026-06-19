import { useEffect, useRef, useState } from "react";
import walletImg from "../images/walletImg.png";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import toast from "react-hot-toast";
import { setUserdata } from "../services/authService";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { authAtom, expenseAtom, groupedExpenseState, isGroupedViewState } from "../store/userAtom";
import { Link, useNavigate } from "react-router-dom";
import { useResetData } from "../hooks/logoutHook";
import "../styleSheets/homePage.css"
import { ExpensePageTable } from "./ExpensePageTable";
import SignOutConfirm from "./signOutConfirm";
import { useTotalExpense } from "../hooks/totalExpenseHook";
import Footer from "./Footer";
import Navbar from "./Navbar";
import useGenerateColor from "../hooks/generateColor";

const ExpensePage = () => {
  const [data, setData] = useRecoilState(expenseAtom);
  const [open, setOpen] = useState(false);
  const [isGroupedView, setIsGroupedView] = useRecoilState(isGroupedViewState);
  const groupedExpenseData = useRecoilValue(groupedExpenseState);

  const navigate = useNavigate();
  const categoryRef = useRef("");
  const expenseRef = useRef("");
  const expenseAmountRef = useRef("");
  const resetData = useResetData();
  const { generateExpenseColors } = useGenerateColor()

  const userData = JSON.parse(localStorage.getItem("user"));
  const user_id = userData?.user_id;
  const total_expenses = useTotalExpense().toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

  useEffect(() => {
    document.body.style.display = "block";
  }, []);

  function handleInputChange(e, ref) {
    ref.current = e.target.value.replace(/^\s+/g, '');
  }

  async function saveExpense() {
    try {
      setOpen(false);

      const category = categoryRef.current?.trim().charAt(0).toUpperCase() + categoryRef.current?.trim().slice(1).toLowerCase();
      const expense = expenseRef.current?.trim().charAt(0).toUpperCase() + expenseRef.current?.trim().slice(1).toLowerCase();
      const expenseAmount = expenseAmountRef.current?.trim();

      if (!category || !expense || !expenseAmount) {
        toast.error("Please fill all fields");
        return;
      }
      const payload = {
        user_id: user_id,
        category: category,
        expense: expense,
        expenseAmount: Number(expenseAmount),
      };
      generateExpenseColors(category)

      const response = await setUserdata(payload);
      toast.success('Expense added successfully!');

      setData((prev) => [...prev, response]);
      localStorage.setItem("expenses", JSON.stringify([...data, response]));
    }
    catch (error) {
      toast.error("Failed to add expense!")
    }

  }

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className={"container"}>
      <Navbar />
      <main>
        <section className={"section"}>
          <div className={"subSection"}>
            <h1 className={"title"}>
              <img src={walletImg} alt="Wallet" className="walletImg" />
              Expense
            </h1>
            <div className={"expenseSummary"}>
              <span className={"summaryLabel"}>Total Expense</span>
              <span className={"amount"}>{total_expenses} </span>
            </div>
            <button className={"newExpenseBtn"} onClick={() => setOpen(true)}>+ New Expense</button>
          </div>
          <div className={"incomeGraph"}>
            <ResponsiveContainer width="97%" height={360} style={{
              borderRadius: "10px", backgroundColor: "#1c1c1f", boxShadow: "rgba(0, 0, 0, 0.4) 2px 4px 11px",
            }}
            >
              <LineChart
                data={isGroupedView ?
                  Object.values(groupedExpenseData).map(group => ({
                    name: group.category,
                    amount: group.totalAmount
                  }))
                  :
                  data.map(item => ({
                    name: item.expense,
                    amount: Number(item.expenseAmount)
                  }))}
                margin={{
                  top: 20, right: 20, left: 0, bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#ffffff", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#ffffff", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#333", border: "none", borderRadius: "8px", color: "#ffffff",
                  }} />
                <Line type="monotone" dataKey="amount" stroke="#fc0000ff" strokeWidth={3} dot={{ fill: "#380909ff", strokeWidth: 2, r: 6 }} activeDot={{ r: 8, fill: "#FF5630" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </section>

        <section className={"expenseListSection"}>
          <div className={"expenseItem"}>
            <h2 className={"expenseListTitle"}>Expense List</h2>
            <ExpensePageTable />
          </div>
        </section>

        <div>
          {open && (
            <div className={"overlay"}>
              <div className={"dialog"} onKeyDown={(e) => { if (e.key === 'Enter') { saveExpense() } }}>
                <div className={"title-image"}>
                  <h2 className={"addExpenseTitle"}>
                    Add Expense
                    <img src={walletImg} alt="Wallet" className="walletImg" />
                  </h2>
                </div>

                <input type="text" className={"input"} placeholder="Enter expense category..." onChange={e => handleInputChange(e, categoryRef)} />
                <input type="text" className={"input"} placeholder="Enter expense source..." onChange={e => handleInputChange(e, expenseRef)} />
                <input type="number" className={"input"} placeholder="Enter expense amount..." onChange={e => handleInputChange(e, expenseAmountRef)} />
                
                <div className={"actions"}>
                  <button className={"cancel"} onClick={() => setOpen(false)}>
                    Cancel
                  </button>
                  <button className={"save"} onClick={saveExpense}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ExpensePage;
