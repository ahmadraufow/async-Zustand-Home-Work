import React, { useEffect, useState } from "react";
import { todoStore } from "./store/todo";
import { Box, Button, Modal, TextField } from "@mui/material";
import { useFormik } from "formik";

const App = () => {
  const [idx, setIdx] = React.useState(null);
  const [info, setInfo] = useState(null);
  const [openInfo, setOpenInfo] = React.useState(false);
  const handleOpeninfo = () => setOpeninfo(true);
const handleCloseInfo = () => setOpenInfo(false);
  const { data, getData, deleteData, addData, editData,searchData } = todoStore();
  useEffect(() => {
    getData();
  }, []);
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const { handleChange, handleSubmit, values, resetForm, setFieldValue } =
    useFormik({
      initialValues: {
        name: "",
        img: "",
        age: 0,
      },
      onSubmit: async (values) => {
        if (idx) {
          await editData(idx, values);
        } else {
          await addData(values);
        }
        handleClose();
        resetForm();
      },
    });
  return (
    <div className="max-w-7xl m-auto ">
      {" "}
      <br />
      <div className="flex items-center gap-3">
        <Button onClick={handleOpen} color="primary" variant="outlined">
          {" "}
          Add
        </Button>
        <TextField
          onChange={(e) => searchData(e.target.value)}
          label="Search"
        />
      </div>
      <div className="flex justify-around flex-wrap">
        {data.map((el) => {
          return (
            <div className="p-10 shadow-2xl mt-[100px] rounded-3xl">
              <img className="w-[100px] h-[100px]" src={el.img} alt="" />
              <h1>
                <b>{el.name}</b>{" "}
              </h1>
              <h1>{el.age}</h1> <br />
              <div className="flex gap-2.5">
                <Button
                  onClick={() => deleteData(el.id)}
                  color="error"
                  variant="outlined"
                >
                  Delete
                </Button>
                <Button
                  onClick={() => {
                    handleOpen();
                    setIdx(el.id);
                    setFieldValue("name", el.name);
                    setFieldValue("img", el.img);
                    setFieldValue("age", el.age);
                  }}
                  color="primary"
                  variant="outlined"
                >
                  Edit
                </Button>
             <Button
  onClick={() => {
    setInfo(el)
    setOpenInfo(true)
  }}
  variant="outlined"
>
  Info
</Button>
              </div>
            </div>
          );
        })}
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <form onSubmit={handleSubmit}>
            <TextField
              name="img"
              label="Img"
              value={values.img}
              onChange={handleChange}
              fullWidth
            />{" "}
            <br />
            <br />
            <TextField
              name="name"
              label="Name"
              value={values.name}
              onChange={handleChange}
              fullWidth
            />
            <br />
            <br />
            <TextField
              name="age"
              label="Age"
              value={values.age}
              onChange={handleChange}
              fullWidth
            />
            <br />
            <br />
            <br />
            <button
              className="bg-blue-500 text-white p-3 rounded-2xl w-[200px]"
              color="primary"
              type="submit"
              fullWidth
            >
              Save User
            </button>
          </form>
        </Box>
      </Modal>
     <Modal open={openInfo} onClose={() => setOpenInfo(false)}>
  <Box sx={style}>
    {info && (
      <div>
        <img src={info.img} width="100" />
        <h1>{info.name}</h1>
        <p>{info.age}</p>
          <Button
                  onClick={handleCloseInfo}
                  color="error"
                  variant="outlined"
                >
                  Close
                </Button>
      </div>
    )}
  </Box>
</Modal>
    </div>
  );
};

export default App;
