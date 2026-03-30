import React, { useState } from "react";

const TodoList = () => {
  const [activity, setActivity] = useState("");
  const [description, setDescription] = useState("");
  const [listData, setListData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addOrUpdateActivity = () => {
    if (activity.trim() === "" || description.trim() === "") return;

    if (editIndex !== null) {
      // UPDATE
      const updatedList = [...listData];
      updatedList[editIndex] = {
        title: activity,
        desc: description,
      };
      setListData(updatedList);
      setEditIndex(null);
    } else {
      // ADD
      setListData((prev) => [
        ...prev,
        { title: activity, desc: description },
      ]);
    }

    setActivity("");
    setDescription("");
  };

  const editActivity = (index) => {
    setActivity(listData[index].title);
    setDescription(listData[index].desc);
    setEditIndex(index);
  };

  const removeActivity = (index) => {
    setListData(listData.filter((_, i) => i !== index));
  };

  const removeAll = () => {
    setListData([]);
  };

  return (
    <div className="container">
      <div className="header">Todo List</div>

      <input
        type="text"
        placeholder="Add activity"
        value={activity}
        onChange={(e) => setActivity(e.target.value)}
      />

      <input
        type="text"
        placeholder="Add description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={addOrUpdateActivity}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <p className="list-heading">Here is your list -</p>

      {listData.length === 0 && (
        <p className="empty-text">No activities added yet</p>
      )}

      {listData.map((item, index) => (
        <div className="list-item" key={index}>
          <div className="listData">
            <strong>{item.title}</strong>
            <p className="desc">{item.desc}</p>
          </div>

          <button onClick={() => editActivity(index)}>Edit</button>

          <button
            className="remove-btn"
            onClick={() => removeActivity(index)}
          >
            Remove
          </button>
        </div>
      ))}

      {listData.length > 1 && (
        <button className="remove-all" onClick={removeAll}>
          Remove All
        </button>
      )}
    </div>
  );
};

export default TodoList;2
