<div align="center">

# 🚀 CODEFLOW

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=30&duration=2500&pause=1000&color=00D8FF&center=true&vCenter=true&width=900&lines=Technology+News+Platform;Programming+%7C+AI+%7C+Web+Development;Built+With+Angular;Component+Based+Architecture" />

<br>

<img src="https://img.shields.io/github/languages/top/USERNAME/CodeFlow?style=for-the-badge&color=00D8FF"/>

<img src="https://img.shields.io/github/stars/USERNAME/CodeFlow?style=for-the-badge"/>

<img src="https://img.shields.io/github/last-commit/USERNAME/CodeFlow?style=for-the-badge"/>

</div>

---

## 🌐 Platform Overview

```mermaid
flowchart LR

A[👤 User]

A --> B[🏠 Home]

A --> C[📰 Posts]

A --> D[👤 Profile]

A --> E[ℹ️ About]

A --> F[🔐 Login]

F --> G[🛡 Auth Guard]

G -->|Authorized| C

G -->|Authorized| D

G -->|Not Authorized| F
```

---

## ⚡ What Users Can Do

```mermaid
mindmap
root((🚀 CodeFlow))

    📰 Read Tech News

        AI Models

        Programming Languages

        Angular

        .NET

        Cloud

    ✍️ Create Posts

    📝 Update Posts

    ❌ Delete Posts

    🔐 Login

    👤 Manage Profile
```

---

## 🛠 Angular Architecture

```mermaid
graph TD

AppComponent

AppComponent --> Navbar

AppComponent --> Router

AppComponent --> Footer

Router --> Home

Router --> Posts

Router --> About

Router --> Profile

Router --> Login

Router --> Register

Posts --> PostCard

Posts --> PostService

Login --> AuthService

Register --> AuthService

AuthService --> AuthGuard
```

---

## 🔒 Route Protection Flow

```mermaid
sequenceDiagram

User->>Protected Page: Request Access

Protected Page->>Auth Guard: Check Token

Auth Guard->>Local Storage: Validate Session

alt Authenticated

Local Storage-->>Auth Guard: Valid

Auth Guard-->>Protected Page: Allow Access

else Not Authenticated

Auth Guard-->>Login Page: Redirect

end
```
