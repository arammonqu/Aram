# Mathematics for Business — Formula Cheat Sheet (Ch. 2 & Ch. 3)
> **Quick Exam Reference** · *ملخص القوانين السريع للامتحان*

---

## Chapter 2: Limits (*النهايات*)

### 2.1 Existence Condition (*شرط وجود النهاية*)
- $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = m \in \mathbb{R} \implies \lim_{x \to a} f(x) = m$
- If $\lim_{x \to a^-} f(x) \neq \lim_{x \to a^+} f(x) \implies$ Limit Does Not Exist (**DNE** / *غير موجودة*).

### 2.2 Limit Laws (*قوانين النهايات*)
Given $\lim_{x \to a} f(x) = l$ and $\lim_{x \to a} g(x) = m$:
1. **Constant:** $\lim_{x \to a} c = c$
2. **Sum / Diff:** $\lim_{x \to a} [f(x) \pm g(x)] = l \pm m$
3. **Product:** $\lim_{x \to a} [f(x) \cdot g(x)] = l \cdot m$
4. **Quotient:** $\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{l}{m} \quad (m \neq 0)$
5. **Scalar:** $\lim_{x \to a} [c \cdot f(x)] = c \cdot l$
6. **Power:** $\lim_{x \to a} [f(x)]^n = l^n$
7. **Root:** $\lim_{x \to a} \sqrt[n]{f(x)} = \sqrt[n]{l} \quad (l > 0,\; n \in \mathbb{Z}^+)$

### 2.3–2.8 Algebraic Methods for $\frac{0}{0}$ (*طرق حل صيغة $0/0$*)
- **Always substitute $x = a$ first!** If finite $\in \mathbb{R} \to$ Done. If $\frac{0}{0} \to$ use:
  - **Method I (Factoring / التحليل):**
    - $a^2 - b^2 = (a - b)(a + b)$
    - $x - a = (\sqrt{x} - \sqrt{a})(\sqrt{x} + \sqrt{a})$
    - $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$
    - $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$
  - **Method II (Conjugate / المرافق):** $(\sqrt{A} - \sqrt{B})(\sqrt{A} + \sqrt{B}) = A - B$
  - **Method III (Numerator Segmentation / تجزئة البسط):** Group cubic terms to expose $(x - a)$ and split fractions.
  - **Method IV (Replacement / الاستبدال):** For $\sqrt[3]{x + k}$, set $y = \sqrt[3]{x + k} \implies x = y^3 - k$, change $x \to a$ to $y \to b$, then factor $y^3 - b^3$.
  - **Method V (Common Denominator / توحيد المقامات):** $\frac{A}{B} - \frac{C}{D} = \frac{AD - BC}{BD}$, $\frac{a - x}{x - a} = -1$.

### 2.9 Method VI: L'Hôpital's Rule (*قاعدة لوبيتال*)
- If $\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{0}{0}$, then $\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$ (differentiate top & bottom **separately**, NOT quotient rule!).
- **Mini-Derivative Box:**
  - $(c)' = 0$
  - $(x^n)' = n x^{n-1}$
  - $(u^n)' = n u^{n-1} \cdot u'$
  - $(\sqrt{u})' = \frac{u'}{2\sqrt{u}}$

---

## Chapter 3: Matrices (*المصفوفات*)

### 3.1 Order & Special Matrices (*الرتبة والأنواع*)
- Order $A_{m \times n}$: $m$ rows $\times$ $n$ columns; entry $a_{ij}$ (row $i$, col $j$).
- Types: Row ($1 \times n$), Column ($m \times 1$), Rectangular ($m \neq n$), Square ($n \times n$), Zero ($O$), Diagonal, Identity ($I_n$), Upper Triangular (zeros below main diag), Lower Triangular (zeros above main diag), Symmetric ($A = A^t$).

### 3.2 Operations (*العمليات على المصفوفات*)
- $A \pm B$: Same order required, element-wise.
- $kA$: Multiply every entry by scalar $k$.
- $A_{m \times p} \cdot B_{p \times n} = C_{m \times n}$: Inner dimensions must match; Row $i \cdot$ Col $j$.
- $AB \neq BA$ in general; $A \cdot I = I \cdot A = A$; $A^2 = AA$, $A^3 = A^2 A$.

### 3.3 Transpose Properties (*خصائص منقول المصفوفة $A^t$*)
1. $(A^t)^t = A$
2. $(kA)^t = k A^t$
3. $(A + B)^t = A^t + B^t$
4. $(AB)^t = B^t A^t$ *(Reverse order! / عكس الترتيب!)*
5. $(ABC)^t = C^t B^t A^t$

### 3.4 Determinants (*المحددات*)
- **$2 \times 2$:** $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$
- **$3 \times 3$ (Sarrus):** Copy Col 1 & Col 2 to the right $\implies (\text{sum of 3 down-diagonals}) - (\text{sum of 3 up-diagonals})$.
- **$3 \times 3$ (Cofactor Expansion):** Use sign grid $\begin{matrix}+&-&+\\-&+&-\\+&-&+\end{matrix}$; expand along a row/column with `0`.

### 3.5 Determinant Properties (*خصائص المحددات*)
1. Two identical rows or columns $\implies |A| = 0$
2. A zero row or zero column $\implies |A| = 0$
3. $|I_n| = 1$
4. $|AB| = |A| \cdot |B|$
5. $|A^n| = |A|^n$
6. $|A^{-1}| = \frac{1}{|A|} \quad (|A| \neq 0)$
7. $|A^t| = |A|$
8. $A$ is **Singular** (*مصفوفة منفردة*) $\iff |A| = 0$ (no inverse).

### 3.6–3.7 Inverse of $2 \times 2$ & Matrix Equation (*المعكوس وحل المعادلة*)
- For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ with $|A| = ad - bc \neq 0$:
  $$\text{adj}(A) = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}, \qquad A^{-1} = \frac{1}{|A|} \cdot \text{adj}(A)$$
- Check: $A \cdot A^{-1} = A^{-1} \cdot A = I_2$.
- Solving $A \cdot B = C \implies B = A^{-1} \cdot C$ *(left-multiply! / الضرب من اليسار!)*.

### 3.8 Solving $2 \times 2$ Linear Systems (*حل نظام معادلتين*)
System: $a_1 x + b_1 y = c_1$ and $a_2 x + b_2 y = c_2$:
- **Matrix Inverse Method:** $AX = B \implies \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1} \begin{bmatrix} c_1 \\ c_2 \end{bmatrix}$
- **Cramer's Rule:**
  $$D = \begin{vmatrix} a_1 & b_1 \\ a_2 & b_2 \end{vmatrix}, \quad D_x = \begin{vmatrix} c_1 & b_1 \\ c_2 & b_2 \end{vmatrix}, \quad D_y = \begin{vmatrix} a_1 & c_1 \\ a_2 & c_2 \end{vmatrix}, \quad x = \frac{|D_x|}{|D|},\; y = \frac{|D_y|}{|D|} \quad (|D| \neq 0)$$
