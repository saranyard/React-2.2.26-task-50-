import { useEffect, useRef, useState } from "react";
export const Task1 = () => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h1>1. Toggle a sidebar open and close using a button.</h1>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      <div style={{ display: "flex" }}>
        {open && (
          <aside style={{ width: 200, background: "#ddd" }}>
            Sidebar
          </aside>
        )}
        <main>Main Content</main> </div>
    </div>
  )
}



export const Task2 = () => {
  const [active, setActive] = useState("Home");
  const menu = ["Home", "About", "Contact"];

  return (
    <div>
      <h1>2. Highlight the selected menu item.</h1>
      {menu.map((item) => (
        <button
          key={item}
          onClick={() => setActive(item)}
          style={{ background: active === item ? "green" : "" }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}




export const Task3 = () => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h1>3. Show and hide a dropdown menu.</h1>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      {open && <ul><li>Item 1</li><li>Item 2</li></ul>}
    </div>
  );
};





export const Task4 = () => {
  const [open, setOpen] = useState(null);
  return (
    <div>
      <h1>4. Close dropdown when another dropdown is opened.</h1>
      {[1, 2].map(i => (
        <div key={i}>
          <button onClick={() => setOpen(open === i ? null : i)}>Menu {i}</button>
          {open === i && <p>Dropdown {i}</p>}
        </div>
      ))}
    </div>
  );
};

export const Task5 = () => {
  const [show, setShow] = useState(false);
  return (
    <div>
      <h1>5. Display tooltip text on hover.</h1>
      <span onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
        Hover me
      </span>
      {show && <p>Tooltip Text</p>}
    </div>
  );
};

export const Task6 = () => {
  const [msg, setMsg] = useState("");
  return (
    <div>
      <h1>6. Show a message when mouse enters and leaves a box.</h1>
      <div
        onMouseEnter={() => setMsg("Mouse Entered")}
        onMouseLeave={() => setMsg("Mouse Left")}
        style={{ width: 100, height: 100, background: "gray" }}
      />
      <p>{msg}</p>
    </div>
  );
};

export const Task7 = () => {
  const [open, setOpen] = useState([]);
  const toggle = i => setOpen(open.includes(i) ? open.filter(x => x !== i) : [...open, i]);
  return (
    <div>
      <h1>7. Create an accordion where multiple sections can open.</h1>
      {[1, 2, 3].map(i => (
        <div key={i}>
          <button onClick={() => toggle(i)}>Section {i}</button>
          {open.includes(i) && <p>Content {i}</p>}
        </div>
      ))}
    </div>
  );
};

export const Task8 = () => {
  const [show, setShow] = useState(false);
  return (
    <div>
      <h1>8. Open and close a modal using buttons.</h1>
      <button onClick={() => setShow(true)}>Open</button>
      {show && <div><p>Modal</p><button onClick={() => setShow(false)}>Close</button></div>}
    </div>
  );
};

export const Task9 = () => {
  const [show, setShow] = useState(true);
  return (
    <div>
      <h1>9. Close modal when clicking outside content.</h1>
      {show && (
        <div onClick={() => setShow(false)} style={{ background: "#0005", padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", padding: 20 }}>
            Modal Content
          </div>
        </div>
      )}
    </div>
  );
};
export const Task10 = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <h1>10. Disable background click when modal is open.</h1>

      <button onClick={() => setOpen(true)}>Open Modal</button>

      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              minWidth: "250px",
            }}
          >
            <p>This is modal content</p>
            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};


export const Task11 = () => {
  const [isGrid, setIsGrid] = useState(true);

  const items = ["Item 1", "Item 2", "Item 3", "Item 4"];

  return (
    <div>
      <h1>11. Toggle between grid and list view.</h1>

      <button onClick={() => setIsGrid(!isGrid)}>
        Switch to {isGrid ? "List" : "Grid"} View
      </button>

      <div
        style={{
          display: isGrid ? "grid" : "block",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              padding: "15px",
              border: "1px solid black",
              textAlign: "center",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Task12 = () => {
  const [tab, setTab] = useState(1);
  return (
    <div>
      <h1>12. Highlight active tab.</h1>
      {[1, 2].map(i => (
        <button key={i} onClick={() => setTab(i)}
          style={{ background: tab === i ? "green" : "" }}>
          Tab {i}
        </button>
      ))}
    </div>
  );
};

export const Task13 = () => {
  const [tab, setTab] = useState("A");
  return (
    <div>
      <h1>13. Switch content based on selected tab.</h1>
      {["A", "B"].map(t => (
        <button key={t} onClick={() => setTab(t)}>{t}</button>
      ))}
      <p>Content {tab}</p>
    </div>
  );
};

export const Task14 = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div>
      <h1>14. Show "Back to top" button after scrolling.</h1>
      {show && <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top</button>}
    </div>
  );
};

export const Task15 = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div>
      <h1>15. Change header style when page is scrolled.</h1>
      <header style={{ background: scrolled ? "black" : "gray", color: "#fff" }}>
        Header
      </header>
    </div>
  );
};



export const Task16 = () => {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const addItem = () => {
    if (input) {
      setItems([...items, input]);
      setInput("");
    }
  };

  return (
    <div>
      <h1>16. Add items to a list using input field.</h1>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={addItem}>Add</button>
      <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </div>
  );
};





export const Task17 = () => {
  const [items, setItems] = useState(["Apple", "Banana"]);

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>17. Remove selected item from list.</h1>
      {items.map((item, i) => (
        <div key={i}>
          {item}
          <button onClick={() => removeItem(i)}>Remove</button>
        </div>
      ))}
    </div>
  );
};





export const Task18 = () => {
  const [items, setItems] = useState(["Apple", "Banana"]);

  const editItem = (index) => {
    const newValue = prompt("Edit item:", items[index]);
    if (newValue) {
      const updated = [...items];
      updated[index] = newValue;
      setItems(updated);
    }
  };

  return (
    <div>
      <h1>18. Edit an existing list item.</h1>
      {items.map((item, i) => (
        <div key={i}>
          {item}
          <button onClick={() => editItem(i)}>Edit</button>
        </div>
      ))}
    </div>
  );
};





export const Task19 = () => {
  const [items] = useState(["A", "B", "C"]);

  return (
    <div>
      <h1>19. Display total number of items.</h1>
      <p>Total: {items.length}</p>
    </div>
  );
};




export const Task20 = () => {
  const [items, setItems] = useState([]);

  return (
    <div>
      <h1>20. Show message when list is empty.</h1>

      <button onClick={() => setItems(["Item 1"])}>Add Item</button>
      <button onClick={() => setItems([])}>Clear List</button>

      {items.length === 0 ? (
        <p>List is empty</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};



export const Task21 = () => {
  const [search, setSearch] = useState("");
  const items = ["Apple", "Banana", "Orange"];

  const filtered = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>21. Filter list items using search input.</h1>
      <input onChange={(e) => setSearch(e.target.value)} />
      <ul>{filtered.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </div>
  );
};





export const Task22 = () => {
  const [items, setItems] = useState(["Banana", "Apple", "Orange"]);

  const sortItems = () => {
    setItems([...items].sort());
  };

  return (
    <div>
      <h1>22. Sort list items alphabetically.</h1>
      <button onClick={sortItems}>Sort</button>
      <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </div>
  );
};





export const Task23 = () => {
  const [items, setItems] = useState(["Banana", "Apple", "Orange"]);
  const [asc, setAsc] = useState(true);

  const toggleSort = () => {
    const sorted = [...items].sort();
    setItems(asc ? sorted.reverse() : sorted);
    setAsc(!asc);
  };

  return (
    <div>
      <h1>23. Toggle between ascending and descending order.</h1>
      <button onClick={toggleSort}>Toggle Sort</button>
      <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </div>
  );
};







export const Task24 = () => {
  const [search, setSearch] = useState("");

  const items = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>24. Count filtered items.</h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Filtered Count: {filteredItems.length}</p>

      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};




export const Task25 = () => {
  const originalList = ["Apple", "Banana", "Orange"];

  const [items, setItems] = useState(originalList);

  const removeFirstItem = () => {
    setItems(items.slice(1));
  };

  const resetList = () => {
    setItems(originalList);
  };

  return (
    <div>
      <h1>25. Reset list to original state.</h1>

      <button onClick={removeFirstItem}>Remove First Item</button>
      <button onClick={resetList}>Reset List</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};








export const Task26 = () => {
  const data = ["Apple", "Banana", "Orange"];
  return (
    <div>
      <h1>26. Create a checkbox list from array data.</h1>
      {data.map((item, i) => (
        <div key={i}>
          <input type="checkbox" /> {item}
        </div>
      ))}
    </div>
  );
};

export const Task27 = () => {
  const data = ["Apple", "Banana", "Orange"];
  const [selected, setSelected] = useState([]);

  const toggle = (item) => {
    setSelected(
      selected.includes(item)
        ? selected.filter((i) => i !== item)
        : [...selected, item]
    );
  };

  return (
    <div>
      <h1>27. Select and unselect multiple items.</h1>
      {data.map((item) => (
        <div key={item}>
          <input
            type="checkbox"
            checked={selected.includes(item)}
            onChange={() => toggle(item)}
          />
          {item}
        </div>
      ))}
    </div>
  );
};

export const Task28 = () => {
  const data = ["A", "B", "C"];
  const [selected, setSelected] = useState([]);

  return (
    <div>
      <h1>28. Show selected items count.</h1>
      {data.map((item) => (
        <div key={item}>
          <input
            type="checkbox"
            onChange={(e) =>
              setSelected(
                e.target.checked
                  ? [...selected, item]
                  : selected.filter((i) => i !== item)
              )
            }
          />
          {item}
        </div>
      ))}
      <p>Selected Count: {selected.length}</p>
    </div>
  );
};

export const Task29 = () => {
  const [selected, setSelected] = useState([]);
  const items = ["A", "B"];

  return (
    <div>
      <h1>29. Enable button only when at least one item selected.</h1>
      {items.map((item) => (
        <div key={item}>
          <input
            type="checkbox"
            onChange={(e) =>
              setSelected(
                e.target.checked
                  ? [...selected, item]
                  : selected.filter((i) => i !== item)
              )
            }
          />
          {item}
        </div>
      ))}
      <button disabled={selected.length === 0}>Submit</button>
    </div>
  );
};

export const Task30 = () => {
  const items = ["A", "B", "C"];
  const [selected, setSelected] = useState([]);

  return (
    <div>
      <h1>30. Clear all selections.</h1>
      {items.map((item) => (
        <div key={item}>
          <input
            type="checkbox"
            checked={selected.includes(item)}
            onChange={() =>
              setSelected(
                selected.includes(item)
                  ? selected.filter((i) => i !== item)
                  : [...selected, item]
              )
            }
          />
          {item}
        </div>
      ))}
      <button onClick={() => setSelected([])}>Clear All</button>
    </div>
  );
};











export const Task31 = () => {
  return (
    <div>
      <h1>31. Create a form with multiple inputs.</h1>
      <input placeholder="Name" />
      <input placeholder="Email" />
    </div>
  );
};


export const Task32 = () => {
  const [form, setForm] = useState({ name: "", email: "" });

  return (
    <div>
      <h1>32. Store all input values in a single state object.</h1>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, [e.target.name]: e.target.value })
        }
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, [e.target.name]: e.target.value })
        }
      />

      <br /><br />

      <h3>Output:</h3>
      <p>Name: {form.name}</p>
      <p>Email: {form.email}</p>
    </div>
  );
};





export const Task33 = () => {
  const [form, setForm] = useState({ name: "", email: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      setError("All fields are required.");
      return;
    }

    setError("");
    alert("Form submitted successfully!");
    console.log(form);
  };

  return (
    <div>
      <h1>33. Validate required fields on submit.</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, [e.target.name]: e.target.value })
          }
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, [e.target.name]: e.target.value })
          }
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};



export const Task34 = () => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!name) setError("Name required");
  };

  return (
    <div>
      <h1>34. Show inline error messages.</h1>
      <input onChange={(e) => setName(e.target.value)} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button onClick={submit}>Submit</button>
    </div>
  );
};





export const Task35 = () => {
  const [form, setForm] = useState({ name: "", email: "" });

  // Check if form is valid
  const isFormValid = form.name.trim() !== "" && form.email.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
    console.log(form);
  };

  return (
    <div>
      <h1>35. Disable submit button until form is valid.</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, [e.target.name]: e.target.value })
          }
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, [e.target.name]: e.target.value })
          }
        />

        <br /><br />

        <button type="submit" disabled={!isFormValid}>
          Submit
        </button>
      </form>
    </div>
  );
};
export const Task36 = () => {
  const [password, setPassword] = useState("");

  const strength =
    password.length < 4
      ? "Weak"
      : password.length < 8
        ? "Medium"
        : "Strong";

  return (
    <div>
      <h1>36. Show password strength text while typing.</h1>
      <input type="password" onChange={(e) => setPassword(e.target.value)} />
      <p>{strength}</p>
    </div>
  );
};

export const Task37 = () => {
  const [show, setShow] = useState(false);
  return (
    <div>
      <h1>37. Toggle password visibility.</h1>
      <input type={show ? "text" : "password"} />
      <button onClick={() => setShow(!show)}>Toggle</button>
    </div>
  );
};

export const Task38 = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div>
      <h1>38. Reset form fields using a button.</h1>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={handleReset}>Reset</button>
    </div>
  );
};


export const Task39 = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(form);
  };

  return (
    <div>
      <h1>39. Display submitted form data in a card layout.</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginTop: "20px",
            width: "250px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>User Details</h3>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
        </div>
      )}
    </div>
  );
};


export const Task40 = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }

    setError("");
    alert("Form submitted successfully!");
  };

  return (
    <div>
      <h1>40. Prevent form submission if any field is empty.</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <br /><br />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};





export const Task41 = () => {
  const cardsData = [
    { id: 1, title: "Card 1", description: "This is first card" },
    { id: 2, title: "Card 2", description: "This is second card" },
    { id: 3, title: "Card 3", description: "This is third card" },
  ];

  return (
    <div>
      <h1>41. Render cards from array of objects.</h1>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {cardsData.map((card) => (
          <div
            key={card.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              width: "200px",
              borderRadius: "8px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};



// Card Component (Child)
export const Card = ({ name, email }) => {
  return (
    <div style={{ border: "1px solid black", padding: "10px", width: "250px" }}>
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
};

// Parent Component
export const Task42 = () => {
  const userData = {
    name: "Saranya",
    email: "saranya@gmail.com",
  };

  return (
    <div>
      <h1>42.Pass Data to Card Component Using Props</h1>

      {/* Passing props */}
      <Card name={userData.name} email={userData.email} />
    </div>
  );
};






export const Task43 = () => {
  const [cards, setCards] = useState([
    { id: 1, title: "Card 1", description: "This is first card" },
    { id: 2, title: "Card 2", description: "This is second card" },
    { id: 3, title: "Card 3", description: "This is third card" },
  ]);

  const deleteCard = (id) => {
    setCards(cards.filter((card) => card.id !== id));
  };

  return (
    <div>
      <h1>43. Delete a card from UI.</h1>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {cards.map((card) => (
          <div
            key={card.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              width: "200px",
              borderRadius: "8px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <button onClick={() => deleteCard(card.id)}>Delete</button>
          </div>
        ))}
      </div>

      {cards.length === 0 && <p>No cards available</p>}
    </div>
  );
};

export const Task44 = () => {
  const [selectedId, setSelectedId] = useState(null);

  const cards = [
    { id: 1, title: "Card 1", description: "This is first card" },
    { id: 2, title: "Card 2", description: "This is second card" },
    { id: 3, title: "Card 3", description: "This is third card" },
  ];

  return (
    <div>
      <h1>44. Highlight selected card.</h1>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => setSelectedId(card.id)}
            style={{
              border: selectedId === card.id
                ? "2px solid green"
                : "1px solid #ccc",
              backgroundColor: selectedId === card.id
                ? "#e6ffe6"
                : "white",
              padding: "15px",
              width: "200px",
              borderRadius: "8px",
              cursor: "pointer",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};




export const Task45 = () => {
  const confirmDelete = () => {
    if (window.confirm("Delete?")) alert("Deleted");
  };
  return (
    <div>
      <h1>45. Show confirmation message before delete.</h1>
      <button onClick={confirmDelete}>Delete</button>
    </div>
  );
};


export const Task46 = () => {
  const [name, setName] = useState("");

  const saveData = () => {
    localStorage.setItem("username", name);
    alert("Data stored in localStorage!");
  };

  return (
    <div>
      <h1>46. Store simple data in localStorage.</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={saveData}>Save</button>
    </div>
  );
};





export const Task47 = () => {
  const [name, setName] = useState("");

  // Load data from localStorage when component mounts
  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) {
      setName(storedName);
    }
  }, []);

  // Save data to localStorage
  const handleSave = () => {
    localStorage.setItem("username", name);
    alert("Saved to localStorage!");
  };

  return (
    <div>
      <h1>47. Retrieve data from localStorage on reload.</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSave}>Save</button>

      <h3>Stored Name: {name}</h3>
    </div>
  );
};





export const Task48 = () => {
  const [name, setName] = useState(() => {
    // Load initial value from localStorage
    return localStorage.getItem("username") || "";
  });

  // Update localStorage whenever "name" changes
  useEffect(() => {
    localStorage.setItem("username", name);
  }, [name]);

  return (
    <div>
      <h1>48. Update stored data when state changes.</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Stored Name: {name}</h3>
    </div>
  );
};



export const Task49 = () => {
  return (
    <div>
      <h1>49. Clear stored data using button.</h1>
      <button onClick={() => localStorage.clear()}>Clear</button>
    </div>
  );
};

export const Task50 = () => {
  const [search, setSearch] = useState("");
  const items = ["Apple", "Banana", "Orange"];

  const filtered = items.filter((i) =>
    i.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>50. Combine list + search + filter in one component.</h1>
      <input onChange={(e) => setSearch(e.target.value)} />
      <ul>{filtered.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
};
