import {useState} from "react";

function Logo() {
  return <h1>My Travel List</h1>;
}

function Form({onAddItems}) {

  const[description,setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    if (!description) return;

    const newItem = {
      id: Date.now(),
      description: description,
      quantity: quantity,
      packed: false, 
    };

    onAddItems(newItem);

    setDescription("");
    setQuantity(1); 
  }
  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>

      <select 
      value={quantity}
      onChange={(e) => setQuantity(Number(e.target.value))}>
        <option value ={1}> 1 </option>
        <option value ={2}> 2 </option>
        <option value ={3}> 3 </option>
      </select>

      <input 
      type="text" 
      placeholder="Item..."
      value = {description}
      onChange={(e) => setDescription(e.target.value) }/>

      <button> Add</button>




    </form>
  );
}

function PackingList({items, onDeleteItem, onToggleItem}) {
  const [search,setSearch] =useState("");

  const filteredItems = items.filter((item) =>
    item.description.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="list">
      <input
        type="text"
        placeholder="Search...."
        value={search}
        onChange={(e) => setSearch(e.target.value)} 
      />
      <ul>
        {filteredItems.map((item) => (
          <Item item ={item } key={item.id} onDeleteItem={onDeleteItem} onToggleItem={onToggleItem}/>
        ))}
      </ul>
    </div>
  );
}

function Item({item, onDeleteItem, onToggleItem}){
    return(
      <li>
        <input 
          type="checkbox"
          checked={item.packed}
          onChange={() => onToggleItem(item.id)} 
        />

        <span style={item.packed ? {textDecoration: "line-through"} : {}}>
          {item.quantity} {item.description}
        </span>
        <button onClick={() => onDeleteItem(item.id)}> ❌ </button>
      </li>
    )

  }


function Stats({items}) {
  const numItems = items.length;
  const numsPacked = items.filter((item) => item.packed).length;
  const percentage = numItems === 0 ? 0 : Math.round((numsPacked / numItems) * 100);
  return (
    <footer className="stats">
      <em>You have {numItems} items in the list. You already packed {numsPacked} ({percentage}%).</em>
    </footer>
  );
}

function App() {
  const[items,setItems] =useState([]);

  function handleAddItems(item){
    setItems((items) => [...items, item]);

  }

  function handleDeleteItem(id){
    setItems((items) => items.filter((item) => item.id !== id));
  }

  function handleToggleItem(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? {...item, packed: !item.packed} : item 
    )
  );  
  }
  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList items={items} onDeleteItem={handleDeleteItem} onToggleItem={handleToggleItem} />
      <Stats items={items}/>
    </div>
  );
}

export default App;
