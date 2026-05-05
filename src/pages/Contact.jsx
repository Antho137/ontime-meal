import React from "react";
import { useForm } from "react-hook-form";

function Contact() {
  const {
    register,
    handleSubmit, 
    reset,
    formState: { errors },
  } = useForm();

  const handleRegister = (data) => {
    console.log(data);
    alert(JSON.stringify(data));
    reset();
  };

  return (
    <div className="text-center mx-auto">
      <form
        className="bg-green-400 w-72 p-5 my-3 mx-auto rounded-md"
        autoComplete="off"
        onSubmit={handleSubmit(handleRegister)}
      >
        <div className="block pb-2">
          <label className="block text-left text-sm font-medium" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className="w-60 px-2 py-1 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-md block"
            {...register("name", {
              required: "Name is required.",
              pattern: {
                value: /^[a-zA-Z\s]+$/,
                message: "Name is not valid.",
              },
            })}
          />
          <small className="text-red-500 font-semibold">
            {errors.name && (
              <p className="errorMsg">{errors.name.message}</p>
            )}
          </small>
        </div>
        <div className="block pb-2">
          <label className="block text-left text-sm font-medium" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className="w-60 px-2 py-1 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-md block"
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                message: "Email is not valid.",
              },
            })}
          />
          <small className="text-red-500 font-semibold">
            {errors.email && <p className="errorMsg">{errors.email.message}</p>}
          </small>
        </div>
        <div className="block pb-2">
          <label htmlFor="message" className="block text-left text-sm font-medium">
            Your message
          </label>
          <textarea
            id="message"
            name="message"
            rows="3"
            {...register("message", {
              required: "message is required.",
              pattern: {
                value: /^(?=.*[A-Z0-9])[\w.,!"'/$ ]+$/i,
                message: "Message is not valid.",
              },
            })}
            className="w-60 block px-2 py-1 text-sm text-gray-900 bg-gray-50 rounded-md shadow-sm border border-gray-300"> 
          </textarea>
          <small className="text-red-500 font-semibold">
            {errors.message && (
              <p className="errorMsg">{errors.message.message}</p>
            )}
          </small>
        </div>
        <div className="block pt-3">
          <label></label>
          <button
            className="w-60 bg-green-900 text-white text-sm pt-0.5 pb-1.5 rounded-md block"
            type="submit"
          >
            Submit your Message
          </button>
        </div>
      </form>
    </div>
  );
}

export default Contact;
