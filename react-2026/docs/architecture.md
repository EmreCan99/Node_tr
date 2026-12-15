# Turkish Dictionary: Architecture

- https://mermaid.live to preview it while you edit.

Legend: solid lines = exists today, dashed lines and "planned" boxes = not built yet.

## 1. Big picture

```mermaid
flowchart LR
    subgraph Browser["Browser (Vite, localhost:5173)"]
        React["React app"]
    end

    subgraph Server["Backend (FastAPI, uvicorn)"]
        Root["GET /"]
        Check["GET /api/check"]
        Search["GET /api/search?q= (planned)"]
    end

    DB[("Database (planned)")]

    React -- "fetch, VITE_API_URL" --> Check
    Check -- "status: alive" --> React
    React -. "dictionary lookup" .-> Search
    Search -.-> DB

    CORS["CORS middleware allows localhost:5173 and ilkapp.onrender.com"]
    CORS --- Server
```

## 2. React components, state and props

```mermaid
flowchart TD
    main["main.jsx (StrictMode, createRoot)"] --> App

    subgraph AppBox["App.jsx"]
        App["App"]
        S1["state: status = Loading..."]
        S2["state: whichPage = Landing"]
        E["useEffect on mount, fetch /api/check"]
        App --- S1
        App --- S2
        App --- E
    end

    App -- "prop: setWhichPage" --> Navbar
    App -- "prop: status" --> Landing
    App -- "no props" --> Experiment

    Navbar["Navbar.jsx, buttons call setWhichPage(Landing or Experiment)"]
    Landing["Landing.jsx, shows The backend is status, search form"]
    Experiment["Experiment.jsx, Deneme Sayfasi, empty form"]

    E -- "setStatus(data.status)" --> S1
    Navbar -- "setWhichPage(...)" --> S2
    S2 -- "conditional render" --> Landing
    S2 -- "conditional render" --> Experiment

    Landing -.-> Planned["planned: query state, results state, fetch on submit"]
```


## 4. Planned: dictionary search (a sketch to edit)

This is a design idea, not existing code. Change it as your decisions change.

```mermaid
sequenceDiagram
    actor User
    participant Landing as Landing.jsx
    participant API as FastAPI /api/search
    participant DB as words table (planned)

    User->>Landing: types a word, clicks Search
    Landing->>Landing: setQuery(word) and setLoading(true)
    Landing->>API: fetch(API_URL + "/api/search?q=" + word)
    API->>DB: SELECT ... WHERE word = q
    DB-->>API: matching rows
    API-->>Landing: JSON list of entries
    Landing->>Landing: setResults(entries) and setLoading(false)
    Landing-->>User: renders the definitions
```

```mermaid
erDiagram
    WORDS ||--o{ DEFINITIONS : has
    WORDS ||--o{ EXAMPLES : has
    WORDS {
        int id PK
        string headword
        string part_of_speech
    }
    DEFINITIONS {
        int id PK
        int word_id FK
        string meaning
    }
    EXAMPLES {
        int id PK
        int word_id FK
        string sentence
    }
```

## Notes
