# Chapter 12: The Revenue Cycle — Sales to Cash Collections (Slides 12-1 to 12-45)

## Overview & Information Flows (Slides 12-1 to 12-6)

The **Revenue Cycle** encompasses the recurring business activities and related information processing operations associated with providing goods and services to customers and collecting cash in payment for those sales (Slide 12-4).

- **Primary Objective (Slide 12-4):** Provide the **right product** in the **right place** at the **right time** for the **right price**.
- **Primary External Exchange (Slide 12-4):** Customers (inquiries, orders, payments flow in; responses, invoices, and goods via carrier with packing slip & bill of lading flow out — Slide 12-3).
- **Inter-Cycle Information Flows (Slides 12-3, 12-5, 12-6):**
  - **Expenditure & Production Cycles:** Receive sales transaction and back-order information to initiate purchasing or manufacturing more inventory; send back information about goods available.
  - **Human Resources / Payroll Cycle:** Uses sales data to calculate sales commissions and bonuses.
  - **General Ledger & Reporting System:** Receives sales data to prepare financial statements and performance reports.
  - **Bank:** Receives cash deposits and sends bank statements.

### Four Basic Revenue Cycle Activities (Slide 12-6)
1. **Sales Order Entry** (Process 1.0)
2. **Shipping** (Process 2.0)
3. **Billing** (Process 3.0)
4. **Cash Collections** (Process 4.0)

---

## General Revenue Cycle Threats & Controls (Slides 12-7 to 12-8)

| Threat (Slide 12-7) | Applicable Controls (Slide 12-8) |
| :--- | :--- |
| **Inaccurate or invalid master data** | Data processing integrity controls; Restriction of access to master data; Review of all changes to master data |
| **Unauthorized disclosure of sensitive information** | Access controls; Encryption |
| **Loss or destruction of master data** | Backup and disaster recovery procedures |
| **Poor performance** | Managerial reports |

---

## 1. Sales Order Entry (Slides 12-9 to 12-21)

- **Department & Reporting Line (Slides 12-9, 12-10):** Performed by the **Sales Order Department**, which typically reports to the **VP of Marketing** (alongside **Customer Service**).
- **Four Steps (Slides 12-9, 12-11):**
  1. Take the customer's order (1.1)
  2. Check and approve the customer's credit (1.2)
  3. Check inventory availability (1.3)
  4. Respond to customer inquiries (1.4 — may be done by Customer Service or Sales Order Entry)

### Step 1.1: Take Customer Orders (Slides 12-12 to 12-13)
- Captured on a **Sales Order** (paper or electronic), received in the store, by mail, by phone, on a website, or by a salesperson in the field (Slide 12-12).
- **Sales Order Fields (Slide 12-12):** Item numbers ordered, quantities, prices, and salesperson.
- **How IT Improves Efficiency & Effectiveness (Slide 12-13):**
  - Online orders route directly to the warehouse for picking and shipping.
  - Sales history customizes customer solicitations.
  - **Choiceboards** let customers customize orders interactively.

### Step 1.2: Check & Approve Credit (Slides 12-14 to 12-15)
Credit sales must be approved *before* the order is processed further (Slide 12-14).
- **General Authorization (Slide 12-15):** For *existing* customers whose order keeps them below their credit limit and who have *no past-due balances*. Performed by checking the customer master file to verify account and status. Credit limits vary based on past history and ability to pay.
- **Specific Authorization (Slide 12-15):** Required for customers who are (a) **new**, (b) have **past-due balances**, or (c) placing orders that **exceed their credit limit**. Performed by the **Credit Manager**, who reports to the **Treasurer** (NOT Sales/Marketing — preserves Segregation of Duties!).

### Step 1.3: Check Inventory Availability (Slides 12-16 to 12-17)
After credit approval, verify sufficient inventory and advise the customer of the delivery date (Slide 12-16).
- **Screen Displays Three Quantities (Slide 12-16):** `Quantity on hand`, `Quantity already committed to others`, and `Quantity on order`.
- **If Sufficient Units Are Available (Slide 12-17):**
  - Complete the sales order and update the **`quantity available`** field in the inventory file.
  - Notify **Shipping**, **Inventory** (Warehouse via picking ticket), and **Billing**.
  - Send an **acknowledgment** to the customer.
- **If Insufficient Units Are Available (Slide 12-17):** Initiate a **Back Order**.
  - **Manufacturing companies:** Notify **Production** to manufacture more units.
  - **Retail companies:** Notify **Purchasing** to buy more units.

### Step 1.4: Respond to Customer Inquiries (Slides 12-18 to 12-19)
- Inquiries may occur *before or after* an order is placed; service quality is critical to customer retention (Slide 12-18).
- **CRM (Customer Relationship Management) Systems (Slide 12-18):** Organize customer data for efficient, personalized service and provide data on customer needs/practices so the company can proactively contact them to reorder.
- **Website Design (Slide 12-19):** Review customer interaction records to spot problems; poorly designed sites create ill will; analyzing website traffic reveals products of greatest interest to boost sales.

### Sales Order Entry Threats & Controls (Slides 12-20 to 12-21)
| Threat (Slide 12-20) | Controls (Slide 12-21) |
| :--- | :--- |
| **Incomplete / inaccurate orders** | Data entry edit controls (Ch. 10); Restriction of access to master data |
| **Invalid orders** | Digital signatures or written signatures |
| **Uncollectible accounts** | Credit limits; Specific authorization for new customers or over-limit sales; Aging of accounts receivable |
| **Stockouts or excess inventory** | Perpetual inventory control system; Use of bar-codes or RFID; Training; Periodic physical counts of inventory; Sales forecasts and activity reports |
| **Loss of customers** | CRM systems, self-help Web sites, and proper evaluation of customer service ratings |

---

## 2. Shipping (Slides 12-22 to 12-29)

- **Department & Reporting Line (Slides 12-23, 12-24):** **Warehouse** picks the order; **Shipping** packs and ships the order. Both have **custody of inventory** and report to the **VP of Manufacturing**.
- **Two Steps (Slides 12-22, 12-23):**
  1. Picking and packing the order (2.1)
  2. Shipping the order (2.2)

### Step 2.1: Pick & Pack the Order (Slide 12-25)
- Triggered by a **Picking Ticket** printed by Sales Order Entry, identifying *which products* to pick and *what quantity*.
- Warehouse workers record actual quantities picked on the picking ticket (paper or electronic) and transfer picked goods to Shipping.

### Step 2.2: Ship the Order (Slides 12-26 to 12-27)
- **Three-Way Quantity Comparison (Slide 12-26):** Shipping compares (1) **Physical count of inventory**, (2) **Quantities on picking ticket**, and (3) **Quantities on sales order**.
- **Online Recording (Slide 12-26):** Clerk records sales order number, item numbers ordered, and quantities shipped. This updates **`quantity-on-hand`** in the inventory master file and produces a **Packing Slip** (lists quantity and description of each item shipped).
- **Bill of Lading (Slide 12-27):** A **legal contract** defining responsibility for goods in transit. Identifies: (1) Carrier, (2) Source, (3) Destination, (4) Special shipping instructions, and (5) Who pays for shipping.
- **Documents Accompanying Shipment (Slide 12-27):** Packing slip, copy of the Bill of Lading, and Freight Bill (sometimes the Bill of Lading doubles as the freight bill). Copies of the Packing Slip and Bill of Lading are also sent to Billing & AR (Slide 12-22).

### Shipping Threats & Controls (Slides 12-28 to 12-29)
| Threat (Slide 12-28) | Controls (Slide 12-29) |
| :--- | :--- |
| **Picking the wrong items or wrong quantity** | Bar-code and RFID technology; Reconciliation of picking lists to sales order details |
| **Theft of inventory** | Restriction of physical access to inventory; Documentation of all inventory transfers; RFID and bar-code technology; Periodic physical counts of inventory and reconciliation to recorded quantities |
| **Shipping errors** *(delay/failure to ship, wrong qty, wrong items, wrong addresses, duplication)* | Reconciliation of shipping documents with sales orders, picking lists, and packing slips; Use RFID systems to identify delays; Data entry via bar-code scanners and RFID; Data entry edit controls (on terminals); Configuration of ERP system to prevent duplicate shipments |

---

## 3. Billing & Accounts Receivable (Slides 12-30 to 12-38)

- **Department & Reporting Line (Slides 12-32, 12-33):** Both **Billing Dept.** and **Accounts Receivable** report to the **Controller** (under the CFO).
- **Two Tasks (Slide 12-30):**
  1. Invoicing (3.1)
  2. Updating accounts receivable (3.2)

### Task 3.1: Invoicing (Slide 12-31)
- Billing is an **information processing activity** repackaging and summarizing data from two sources:
  - **Shipping Department:** Items and quantities shipped (Packing Slip & Bill of Lading).
  - **Sales Order Entry:** Prices and other sales terms (Sales Order).
- **Primary Document — Sales Invoice (Slide 12-31):** Notifies the customer of (1) the **amount to be paid** and (2) **where to send payment**.

### Task 3.2: Updating Accounts Receivable (Slides 12-33 to 12-36)
- AR **debits** customer accounts for invoices and **credits** customer accounts for customer payments (Slide 12-33).
- **Two Methods of Maintaining Accounts Receivable (Slides 12-33 to 12-35):**
  - **Open-Invoice Method (Slide 12-34):** Customers pay according to *each invoice*. Two copies are sent; the customer returns one copy with payment — this **turnaround document** is a **Remittance Advice**.
    - *Advantages:* Conducive to offering early-payment discounts; results in more uniform cash collection flow.
    - *Disadvantage:* More complex to maintain.
  - **Balance-Forward Method (Slide 12-35):** Customers pay according to the amount on their **monthly statement** (lists transactions since last statement and current balance).
    - *Advantages:* More efficient and reduces costs (no per-sale billing); more convenient for customer (one monthly remittance).
- **Exception Procedures — Adjustments & Write-Offs (Slide 12-36):** Adjustments for **returns**, **allowances for damaged goods**, and **write-offs as uncollectible** are handled by the **Credit Manager** (who reports to the Treasurer — segregated from AR and Sales!).

### Billing Threats & Controls (Slides 12-37 to 12-38)
| Threat (Slide 12-37) | Controls (Slide 12-38) |
| :--- | :--- |
| **Failure to bill** | Separation of billing and shipping functions; Periodic reconciliation of invoices with sales orders, picking tickets, and shipping documents |
| **Billing errors** | Configuration of system to automatically enter pricing data; Restriction of access to pricing master data; Data entry edit controls; Reconciliation of shipping documents (picking tickets, bills of lading, packing list) to sales orders |
| **Posting errors in accounts receivable** | Data entry controls; Reconciliation of batch totals; Mailing of monthly statements to customers; Reconciliation of subsidiary accounts to general ledger |
| **Inaccurate or invalid credit memos** | Segregation of duties of credit memo authorization from both sales order entry and customer account maintenance; Configuration of system to block credit memos unless there is corresponding documentation of return of damaged goods or specific authorization by management |

---

## 4. Cash Collections (Slides 12-39 to 12-45)

- **Department & Reporting Line (Slides 12-39, 12-40):** The **Cashier**, who reports to the **Treasurer**, handles customer remittances and deposits them in the bank.
- **Golden SoD Rule (Slide 12-39):** **Accounts Receivable personnel must NEVER have access to cash (including checks).**

### Cash Collection Approaches (Slides 12-41 to 12-43)
1. **Mailroom Turnaround Docs (Slide 12-41):** Mailroom opens customer envelopes and forwards checks to Cashier while sending AR either (a) **remittance advices**, (b) **photocopies of remittance advices**, or (c) a **remittance list** prepared in the mailroom.
2. **Lockbox Arrangements (Slide 12-41):** Customers mail payments directly to a bank P.O. box. Bank deposits cash and sends the company remittance advices, an electronic list of remittances, and copies of checks.
3. **Electronic Lockboxes (Slide 12-42):** Bank receives and scans checks and immediately sends electronic notification with **customer account number** and **amount remitted**.
4. **EFT / ACH Bill Payment (Slide 12-42):** Customers remit electronically via the banking system's **Automated Clearing House (ACH)** network, eliminating mailing delays.
   > **Exam Alert (Slide 12-42):** Problem with plain EFT — some banks lack *both* EDI and EFT capabilities, complicating timely crediting of the customer's account when remittance data arrives separately from funds.
5. **FEDI — Financial Electronic Data Interchange (Slide 12-43):** Integrates **EFT + EDI** so remittance data and funds transfer instructions travel *simultaneously*. **Requirement:** Both buyer and seller must use **EDI-capable banks**.
6. **Credit Cards / Procurement Cards (Slide 12-43):** Speeds collection (issuer typically transfers funds within **2 days**), but typically costs **2–4% of gross sales price**.

### Cash Collections Threats & Controls (Slides 12-44 to 12-45)
| Threat (Slide 12-44) | Controls (Slide 12-45) |
| :--- | :--- |
| **1. Theft of cash** | Separation of cash handling function from accounts receivable and credit functions; Regular bank reconciliation by someone independent of cash collections; Use of EFT, FEDI, and lockboxes to minimize employee handling; Prompt, restrictive endorsement of all customer checks; Having **two people** open all mail likely to contain customer payments; Use of cash registers; Daily deposit of all cash receipts |
| **2. Cash flow problems** | Lockbox arrangements, EFT, or credit cards; Discounts for prompt payment by customers; Cash flow budgets |
