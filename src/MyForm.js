import { useRef } from "react";

export const MyForm = () => {
  const nameRef = useRef("");
  const handleOnSubmit = (e) => {
    e.preventDefault();
    const name = nameRef.current.value;
    console.log(name);
  };
  const handleOnChange = (e) => {
    const str = e.target.value;
    console.log(str);
  };
  return (
    <form action="" className="card" onSubmit={handleOnSubmit}>
      <div className="mb-3">
        <input
          type="text"
          required
          placeholder="Name"
          className="form-control"
          ref={nameRef}
        />
      </div>
      <button className="btn btn-primary">submit</button>
    </form>
  );
};
