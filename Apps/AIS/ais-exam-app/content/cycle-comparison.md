# Revenue Cycle vs. Expenditure Cycle — Side-by-Side Mirror Cheat Sheet

Use this mirror matrix to lock in how **Chapter 12 (Revenue Cycle)** and **Chapter 13 (Expenditure Cycle)** directly reflect each other across activities, documents, org chart reporting lines, methods, and internal controls (Slide 13-51).

---

## 1. High-Level Overview Mirror

| Dimension | Chapter 12: Revenue Cycle | Chapter 13: Expenditure Cycle |
| :--- | :--- | :--- |
| **Primary Objective** | Provide right product, right place, right time, right price *(12-4)* | Minimize total cost of acquiring & maintaining inventory, supplies, and services *(13-49)* |
| **External Trading Partner** | **Customers** *(12-3, 12-4)* | **Suppliers / Vendors** *(13-48, 13-50)* |
| **Cash Direction** | Cash **Inflow** (Cash Collections) | Cash **Outflow** (Cash Disbursements) |
| **Triggering Link Between Cycles** | Stockout triggers **Back Order** → Expenditure Cycle *(12-17)* | Receipt of back-ordered goods → notified back to **Revenue Cycle** *(13-48, 13-50)* |
| **General Threats** | Inaccurate/invalid master data; Unauthorized disclosure; Loss/destruction of master data; Poor performance *(12-7)* | Inaccurate/invalid master data; Unauthorized disclosure; Loss/destruction of data; Poor performance *(13-52)* |

---

## 2. Four Mirrored Activities & Departments

| Step | Revenue Cycle (Ch. 12) | Expenditure Cycle (Ch. 13) | Mirror Insight |
| :--- | :--- | :--- | :--- |
| **Activity 1** | **Sales Order Entry** *(12-9)* — Sales Order Dept → **VP of Marketing** | **Ordering Goods/Services** *(13-54)* — Purchasing Dept (Buyer) → **VP of Manufacturing** | Customer's Purchase Order becomes seller's Sales Order. |
| **Activity 2** | **Shipping** *(12-22)* — Warehouse & Shipping → **VP of Manufacturing** | **Receiving & Storing** *(13-67)* — Receiving & Inventory Stores → Warehouse Mgr → **VP of Manufacturing** | Seller ships with Packing Slip & BoL; Buyer counts with Blind PO & creates Receiving Report. |
| **Activity 3** | **Billing & AR** *(12-30)* — Billing & AR → **Controller** | **Approving Supplier Invoices** *(13-75)* — Accounts Payable → **Controller** | Seller issues Sales Invoice (debits AR); Buyer matches PO + Receiving Report + Invoice (credits AP). |
| **Activity 4** | **Cash Collections** *(12-39)* — Cashier → **Treasurer** | **Cash Disbursements** *(13-82)* — Cashier → **Treasurer** | Both Cashiers report to **Treasurer**, completely segregated from AR/AP under **Controller**. |

---

## 3. Core Documents Mirror Table

| Stage | Revenue Cycle Document (Ch. 12) | Expenditure Cycle Counterpart (Ch. 13) |
| :--- | :--- | :--- |
| **Order Initiation** | **Sales Order** (item #s, qtys, prices, salesperson) *(12-12)* | **Purchase Requisition** (internal request) → **Purchase Order** (contract + promise to pay) *(13-58, 13-61)* |
| **Physical Fulfillment** | **Picking Ticket** (warehouse) → **Packing Slip** & **Bill of Lading** (legal carrier contract) *(12-25 to 12-27)* | **Blind PO** (hides qty) → **Receiving Report** (verifies qty & quality) *(13-70, 13-74)* |
| **Billing / Approval** | **Sales Invoice** (amount owed & remit-to) *(12-31)* | **Supplier Invoice** + **Disbursement Voucher** → **Voucher Package** (Invoice + PO + Receiving Report) *(13-78, 13-82)* |
| **Exceptions / Returns** | **Credit Memo** (authorized by Credit Manager for returns, allowances, write-offs) *(12-36, 12-38)* | **Debit Memo** (3 copies: Supplier [sends back Credit Memo], AP, Shipping w/ returned goods) *(13-71)* |
| **Remittance / Payment** | **Remittance Advice** (turnaround doc) or **Remittance List** *(12-34, 12-41)* | **Check / EFT / FEDI** authorized by complete Voucher Package *(13-82, 13-84)* |

---

## 4. Organization Chart & Segregation of Duties (SoD) Matrix

| Executive Branch | Revenue Cycle Units (Slide 12-10) | Expenditure Cycle Units (Slide 13-55) | Core Function (ARC) |
| :--- | :--- | :--- | :--- |
| **VP of Marketing** | Sales Order, Customer Service | *(Not in Expenditure partial chart)* | Transaction Initiation / Authorization (within limits) |
| **VP of Manufacturing** | Warehouse, Shipping | Purchasing, Receiving, Inventory Stores | **Custody** of Inventory (and Purchasing Authorization) |
| **CFO → Controller** | Billing Dept., Accounts Receivable | Accounts Payable | **Recording** (Accounting & Subsidiary Ledgers) |
| **CFO → Treasurer** | Credit Manager, Cashier | Cashier | **Authorization** (Credit) & **Custody** of Cash |

> **Golden Exam Rule:** Never combine **Custody** (Cashier / Warehouse / Inventory Stores), **Recording** (AR / AP / Billing), and **Authorization** (Credit Manager / Purchasing / Approving Invoices) in the same person or reporting line!

---

## 5. Processing Methods & IT Accelerators Comparison

| Domain | Revenue Cycle (Ch. 12) | Expenditure Cycle (Ch. 13) |
| :--- | :--- | :--- |
| **Ledger / Billing Methods** | **Open-Invoice** (pay per invoice, remittance advice, early discounts, uniform cash) vs. **Balance-Forward** (monthly statement, lower cost, convenient) *(12-34, 12-35)* | **Non-Voucher** (open-invoice → paid-invoice file) vs. **Voucher System** (disbursement voucher: 1 check for many invoices, pre-numbered audit trail, separates approval & payment) *(13-78, 13-79)* |
| **Inventory Approaches** | Checks `qty on hand`, `qty committed`, `qty on order`; updates `qty available` (order) and `qty on hand` (shipping) *(12-16, 12-17, 12-26)* | **EOQ** (min ordering + carrying + stockout; reorder point), **MRP** (forecasting & scheduling), **JIT** (actual sales, small frequent deliveries) *(13-56, 13-57)* |
| **Eliminating Paper / Friction** | Online order routing, **Choiceboards**, **CRM**, Lockbox, Electronic Lockbox, EFT/ACH, **FEDI**, Credit/P-Cards *(12-13, 12-18, 12-41 to 12-43)* | **EDI** POs & invoices, **VMI**, Reverse Auctions, Pre-Award Audits, **ERS** (`Qty Received × PO Price`, no vendor invoice), P-Cards, Corporate Travel Cards, **FEDI** *(13-62, 13-81, 13-84)* |
| **Signature Fraud Controls** | Two people open mail; restrictive endorsement; independent bank rec; block unauthorized credit memos; daily deposits *(12-38, 12-45)* | Blind PO; cancel/stamp paid original invoices; dedicated banking PC/browser; ACH blocks; dual signatures; imprest petty cash + surprise audits; **Positive Pay**; job rotation & gift disclosures (kickbacks) *(13-66, 13-74, 13-86 to 13-88)* |
