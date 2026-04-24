# 🌳 Tree Hierarchy Explorer (BFHL Full Stack Challenge)

A full stack web application built for the **SRM Full Stack Engineering Challenge (Bajaj Finserv Health)**.

This project processes hierarchical relationships from node inputs, constructs tree structures, detects cycles, removes duplicates, and returns structured insights via a REST API and an interactive frontend.

---

## 🔗 Live Demo

* 🌐 Frontend + Backend:
  https://bfhl-project-yymr.onrender.com

* 📦 GitHub Repository:
  https://github.com/SarathChandra26/bfhl-project

---

## 📌 Features

* Accepts node relationships (e.g., `A->B`)
* Validates input format
* Removes duplicate edges
* Detects cycles in graphs
* Constructs hierarchical trees
* Calculates tree depth
* Handles multiple independent trees
* Identifies invalid entries
* Returns structured JSON response
* Interactive UI for visualization

---

## 🛠 Tech Stack

**Frontend**

* HTML
* CSS
* JavaScript

**Backend**

* Node.js
* Express.js

**Deployment**

* Render

---

## ⚙️ API Specification

### Endpoint

POST /bfhl

### Request Body

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

### Response Format

```json
{
  "user_id": "sarathchandra_29032006",
  "email_id": "sarathchandra_ummadishetty@srmap.edu.in",
  "college_roll_number": "AP23110010202",
  "hierarchies": [],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 0,
    "total_cycles": 0,
    "largest_tree_root": ""
  }
}
```

---

## 🧠 Processing Logic

* Valid format: `X->Y` (single uppercase letters)
* Invalid inputs are filtered separately
* Duplicate edges are ignored after first occurrence
* Graph is constructed using adjacency mapping
* Cycle detection implemented using DFS
* Trees built from root nodes
* Depth = longest root-to-leaf path

---

## 🚀 How to Run Locally

```bash
git clone https://github.com/SarathChandra26/bfhl-project.git
cd bfhl-project
npm install
node server.js
```

Open in browser:
http://localhost:3000

---

## 📁 Project Structure

```
bfhl-project/
│
├── server.js
├── package.json
├── package-lock.json
├── public/
│   └── index.html
├── .gitignore
└── README.md
```

---

## ⚠️ Notes

* API response time is optimized (< 3 seconds)
* CORS is enabled
* No hardcoded outputs
* Fully dynamic logic implementation

---

## 👤 Author

Sarath Chandra Ummadishetty
SRM University AP
Computer Science Engineering

---

## 🏁 Summary

This project demonstrates:

* Strong problem solving using graphs & trees
* Backend API design
* Full stack integration
* Handling real-world edge cases

---

⭐ Star the repo if you like it!
