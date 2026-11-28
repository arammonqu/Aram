# Chapter 13: The Expenditure Cycle — Purchasing to Cash Disbursements (Slides 13-46 to 13-88)

## Overview & Information Flows (Slides 13-46 to 13-51)

The **Expenditure Cycle** encompasses recurring business activities and information processing related to purchasing and paying for goods and services (Slide 13-49).

- **Primary Objective (Slide 13-49):** **Minimize the total cost** of acquiring and maintaining inventories, supplies, and the various services the organization needs to function.
- **Primary External Exchange (Slide 13-50):** **Suppliers (Vendors)** — purchase orders and payments flow out; goods/services and supplier invoices flow in (Slide 13-48).
- **Inter-Cycle Information Flows (Slides 13-48, 13-50, 13-51):**
  - **Inbound Needs:** From **Revenue Cycle** (back orders), **Inventory Control** (purchase needs), **Various Departments** (purchase needs), and **Production Cycle** (raw material needs).
  - **Outbound Receipt Notifications:** Notifies requesting units upon receipt of goods.
  - **General Ledger & Reporting System:** Receives purchase and payment data for internal and external financial reporting.

### Four Basic Expenditure Cycle Activities (Slide 13-51)
These activities **mirror** the four Revenue Cycle activities:
1. **Ordering materials, supplies, and services** (Process 1.0)
2. **Receiving materials, supplies, and services** (Process 2.0)
3. **Approving supplier invoices** (Process 3.0)
4. **Cash disbursements** (Process 4.0)

---

## General Expenditure Cycle Threats & Controls (Slides 13-52 to 13-53)

| Threat (Slide 13-52) | Applicable Controls (Slide 13-53) |
| :--- | :--- |
| **Inaccurate or invalid master data** | Data processing integrity controls; Restriction of access to master data; Review of all changes to master data |
| **Unauthorized disclosure of sensitive information** | *(Mirrors Ch. 12 General Controls on Slide 12-8: Access controls & Encryption; not reprinted on Slide 13-53)* |
| **Loss or destruction of data** | *(Mirrors Slide 12-8: Backup & disaster recovery procedures; not reprinted on Slide 13-53)* |
| **Poor performance** | *(Mirrors Slide 12-8: Managerial reports + Slide 13-60 supplier performance tracking; not reprinted on Slide 13-53)* |

> **Slide Check (Slides 13-52 to 13-53):** Notice that Slide 13-52 lists 4 General Threats, while Slide 13-53 explicitly prints only the **3 General Controls for Threat 1**: (1) Data processing integrity controls, (2) Restriction of access to master data, and (3) Review of all changes to master data. Threats 2–4 follow the same general controls shown on Slide 12-8.

---

## 1. Ordering Materials, Supplies, and Services (Slides 13-54 to 13-66)

- **Key Decisions (Slide 13-54):** Identifying **what, when, and how much** to purchase, and **from whom**. Weaknesses in inventory control (inaccurate records) cause shortages.
- **Department & Reporting Line (Slides 13-55, 13-59):** Performed by a **Purchasing Agent (Buyer)** in the **Purchasing Department**, which typically reports to the **VP of Manufacturing** in manufacturing companies. Duties: selects suitable suppliers and issues purchase orders (Slide 13-55).

### Three Alternate Inventory Control Methods (Slides 13-54, 13-56, 13-57)
| Method | Core Logic & Goal | Key Mechanics |
| :--- | :--- | :--- |
| **EOQ (Economic Order Quantity)** *(Slide 13-56)* | Traditional approach: keep enough stock so production is never interrupted. | Calculates optimal order size by minimizing **Ordering + Carrying + Stockout costs**; also computes the **reorder point**. |
| **MRP (Materials Requirements Planning)** *(Slide 13-57)* | Reduce inventory levels via better **forecasting**. | Carefully schedules production and purchasing around improved sales forecasts. |
| **JIT (Just-In-Time)** *(Slide 13-57)* | Minimize or eliminate inventory by responding to **actual sales** (not forecasts). | Frequent, small deliveries of materials/parts directly to the production location. |

### Purchase Requisition → Supplier Selection → Purchase Order (Slides 13-58 to 13-62)
- **Purchase Requisition (Slide 13-58):** Paper or electronic form identifying: (1) who is requesting goods, (2) delivery location, (3) date needed, (4) item numbers, descriptions, quantities, prices, (5) possibly a suggested supplier, and (6) department & account number to charge. Details are pulled from supplier and inventory master files.
- **Supplier Selection Criteria (Slide 13-59):** **Price**, **Quality**, and **Dependability** (critical in **JIT** because late/defective deliveries halt production). **ISO 9000** certification verifies adequate supplier quality control processes.
- **Supplier Tracking & Evaluation (Slide 13-60):** Once selected, store the supplier in the product inventory master file (plus a list of alternates). Track purchase prices, **rework and scrap costs**, and delivery performance. **Purchasing must be evaluated on minimizing TOTAL costs, not just purchase price.**
- **Purchase Order (PO) (Slide 13-61):** Formal request for a supplier to sell and deliver specified products at specified prices. It is **both a contract and a promise to pay**. Contains: supplier & purchasing agent names, order & requested delivery dates, delivery location, shipping method, and item details.
- **IT Cost-Cutting Tools (Slide 13-62):** Major cost driver is the *number of POs processed*. Reduce time/cost via: **EDI** PO transmission, **Vendor-Managed Inventory (VMI)**, **Reverse Auctions**, and **Pre-Award Audits**.

### Spotlight: Kickbacks (Threat No. 6 — Slide 13-64)
> **Kickbacks (Slide 13-64):** Gifts from suppliers to purchasing agents intended to influence supplier selection. They trigger multiple other threats: paying **inflated prices**, buying **unneeded items**, and buying **inferior-quality goods**. *(Note: Kickbacks appears as the 7th bullet on Slide 13-63, while the source deck titles Slide 13-64 "THREAT NO. 6—Kickbacks".)*

### Ordering Threats & Controls (Slides 13-63 to 13-66)
| Threat (Slide 13-63) | Controls (Slides 13-65 to 13-66) |
| :--- | :--- |
| **Inaccurate inventory records** | Perpetual inventory system; Bar coding or RFID tags; Periodic physical counts of inventory |
| **Purchasing items not needed** | Perpetual inventory system; Review and approval of purchase requisitions; Centralized purchasing function |
| **Purchasing at inflated prices** | Price lists; Competitive bidding; Review of purchase orders; Budgets |
| **Purchasing goods of inferior quality** | Purchasing only from approved suppliers; Review and approval of purchases from new suppliers; Holding purchasing managers responsible for rework and scrap costs; Tracking and monitoring product quality by supplier |
| **Unreliable suppliers** | Requiring suppliers to possess quality certification (e.g., ISO 9000); Collecting and monitoring supplier delivery performance data |
| **Purchasing from unauthorized suppliers** | Maintaining an approved supplier list and configuring the system to permit POs only to approved suppliers; Review and approval of purchases from new suppliers; EDI-specific controls (access, order review, encryption, policy) |
| **Kickbacks** *(Slide 13-64)* | Requiring purchasing agents to disclose financial and personal interests in suppliers; Training employees how to respond to gift offers; Job rotation and mandatory vacations; Supplier audits |

---

## 2. Receiving & Storing Goods (Slides 13-67 to 13-74)

- **Departments & Reporting Line (Slides 13-67, 13-68):** **Receiving** accepts deliveries and **Inventory Stores** stores goods. Both normally report to the **Warehouse Manager**, who reports to the **VP of Manufacturing** (shown directly under VP of Manufacturing on the partial org chart, Slide 13-68). Receipt of goods must be communicated to **Inventory Control** to update records.
- **Two Major Responsibilities of Receiving (Slides 13-68, 13-69):**
  1. **Decide whether to accept delivery** (verify existence of a valid PO — accepting unordered goods wastes time, handling, and storage).
  2. **Verify quantity and quality of delivered goods** (ensures company only pays for goods received and updates inventory accurately).

### Receiving Report & Exception Handling (Slides 13-70 to 13-72)
- **Receiving Report (Slide 13-70):** Primary document showing date received, shipper, supplier, PO number, item number, description, unit of measure, quantity, plus space for receiver/inspector signature and comments.
- **Workflow (Slide 13-70):** Clerk compares PO number on packing slip to open PO file → counts goods → inspects for damage → routes to warehouse/factory.
- **Three Possible Exceptions (Slide 13-70):** (1) Quantity differs from ordered, (2) Goods are damaged, (3) Goods are of inferior quality.
- **Exception Resolution & Debit Memo (Slide 13-71):** The **Purchasing Agent** resolves exceptions with the supplier. For quantity mismatches, supplier adjusts invoice. For damaged/inferior goods, once supplier agrees to a return or discount, a **Debit Memo** is prepared in **3 copies**:
  1. **Supplier** → returns a **Credit Memo** in acknowledgment.
  2. **Accounts Payable** → adjusts the payable balance.
  3. **Shipping** → accompanies the returned goods back to the supplier.
- **IT & Efficiency in Receiving (Slide 13-72):** Bar-coding, **RFID** (Radio Frequency Identification), EDI & satellite technology, and **Freight Audits** (identify ways to cut freight costs and ensure suppliers aren't billing transportation costs they are supposed to assume).

### Receiving Threats & Controls (Slides 13-73 to 13-74)
| Threat (Slide 13-73) | Controls (Slide 13-74) |
| :--- | :--- |
| **Accepting unordered items** | Requiring existence of approved purchase order prior to accepting any delivery |
| **Mistakes in counting** | Do not inform receiving employees about quantity ordered (**Blind PO**); Require receiving employees to sign receiving report; Incentives; Document transfer of goods to inventory; Use of bar-codes and RFID tags; ERP configuration to flag discrepancies exceeding a tolerance threshold |
| **Verifying receipt of services** | Budgetary controls; Audits |
| **Theft of inventory** | Segregation of duties: custody of inventory versus receiving; Restriction of physical access to inventory; Documentation of all transfers between receiving and inventory employees; Periodic physical counts and reconciliation to recorded quantities |

---

## 3. Approving Supplier Invoices (Slides 13-75 to 13-81)

- **Sub-Processes & Reporting Line (Slides 13-75, 13-76):** Payment involves (1) **Approval of vendor invoices** by **Accounts Payable** (reports to the **Controller**) and (2) **Actual payment** by the **Cashier** (reports to the **Treasurer**).
- **Legal Obligation Timing Difference (Slide 13-75):** Legal obligation to pay arises **when goods are received**, yet most companies pay only after receiving and approving the invoice. This timing gap may require **adjusting entries at fiscal period-end**.
- **Objective of Accounts Payable (Slide 13-77):** Authorize payment *only* for goods/services that were **ordered** (PO from Purchasing) and **actually received** (Receiving Report from Receiving).

### Non-Voucher vs. Voucher System vs. ERS (Slides 13-77 to 13-81)
- **Non-Voucher System (Slide 13-78):** Approved invoices are posted to individual supplier records in AP and stored in an **open-invoice file**. When paid, the voucher package is removed, marked paid, and moved to the **paid-invoice file**.
- **Voucher System (Slides 13-78 to 13-79):** Also creates a **Disbursement Voucher** identifying the supplier, listing outstanding invoices, and showing net amount payable after discounts/allowances.
  - **Three Advantages (Slide 13-79):**
    1. Pays several invoices at once (reduces number of checks written).
    2. Vouchers can be **pre-numbered**, simplifying the payables audit trail.
    3. Separates invoice approval from invoice payment, enabling better scheduling of both.
- **Evaluated Receipt Settlement — ERS (Slide 13-81):** Eliminates vendor invoices by matching the **PO** directly with the **Receiving Report** and calculating:
  `Amount Owed = Quantity Received (Receiving Report) × Unit Price (Purchase Order)` → Pay Vendor.

### Approving Invoices Threats & Controls (Slides 13-80 to 13-81)
| Threat (Slide 13-80) | Controls (Slide 13-81) |
| :--- | :--- |
| **Errors in supplier invoices** | Verification of invoice accuracy; Requiring detailed receipts for procurement card purchases; **Evaluated receipt settlement (ERS)** (match PO with receiving report); Restriction of access to supplier master data; Verification of freight bill and use of approved delivery channels |
| **Mistakes in posting to accounts payable** | Data entry edit controls; Reconciliation of detailed accounts payable records with the general ledger control account |

---

## 4. Cash Disbursements (Slides 13-82 to 13-88)

> **Slide Deck Note (Slides 13-82 & 13-84):** Slides 13-82 and 13-84 carry a header typo ("Cash Disbursement Threats") in the original slide deck. Slide 13-82 actually covers the **Cash Disbursement Process Overview**, Slide 13-84 covers **Processing Efficiency Improvements**, and Slide 13-85 lists the **6 actual Cash Disbursement Threats**.

### Cash Disbursement Process (Slides 13-82 to 13-83)
- Performed by the **Cashier**, who reports to the **Treasurer** (issues payment to vendors — Slide 13-83).
- Cashier receives the **Voucher Package** (vendor invoice + PO + receiving report), which authorizes issuing a check or EFT to the supplier (Slide 13-82).

### Improving Cash Disbursement Efficiency (Slide 13-84)
- Require suppliers to submit invoices via **EDI**.
- Configure the system to **auto-match** invoices to POs and receiving reports.
- **Eliminate vendor invoices** (ERS).
- Use **Procurement Cards (P-cards)** for non-inventory purchases.
- Use **corporate credit cards and electronic forms** for travel expenses.
- Prepare careful **cash budgets** to capture early-payment discounts.
- Use **FEDI** to pay suppliers.

### Cash Disbursement Threats & Controls (Slides 13-85 to 13-88)
| Threat (Slide 13-85) | Controls (Slides 13-86 to 13-88) |
| :--- | :--- |
| **1. Failure to take advantage of discounts for prompt payment** | Filing of invoices by due date for discounts; Cash flow budgets *(13-86)* |
| **2. Paying for items not received** | Matching all supplier invoices to supporting docs acknowledged by both receiving and inventory control; Budgets (for services); Requiring receipts for travel expenses; Corporate credit cards for travel expenses *(13-86)* |
| **3. Duplicate payments** | Requiring a complete voucher package for all payments; Policy to pay only from **original copies** of supplier invoices; **Cancelling** all supporting documents when payment is made *(13-86, 13-87)* |
| **4. Theft of cash** | Physical security of blank checks & check-signing machine; Periodic accounting of all sequentially numbered checks by cashier; Access controls to EFT terminals; Dedicated computer & browser for online banking; **ACH blocks** on accounts not used for payments; Separation of check-writing function from AP; Dual signatures on checks above a specified threshold; Regular independent bank reconciliation; Restriction of access to supplier master file; Limiting who can create/process one-time suppliers; Running petty cash as an **imprest fund**; Surprise audits of petty cash fund *(13-87, 13-88)* |
| **5. Check alteration** | Check protection machines; Use of special inks and papers; **"Positive Pay"** arrangements with banks *(13-88)* |
| **6. Cash flow problems** | Cash flow budget *(13-88)* |
