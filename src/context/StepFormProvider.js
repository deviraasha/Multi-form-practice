"use client";
import { initialValueForm } from "@/constant/enum";
import React, { createContext, useContext, useState, useEffect } from "react";

const FormStorageContext = createContext();

export const useFormStorage = () => useContext(FormStorageContext);

export const FormStorageProvider = ({ children, formIdentifier }) => {
  const [formData, setFormData] = useState(initialValueForm);
  const [data, setData] = useState([])

  useEffect(() => {
    const storedData = localStorage.getItem("testing");
    const storedDataList = localStorage.getItem("listData");
    setFormData(storedData ? JSON.parse(storedData) : initialValueForm);
    setData(storedDataList ? JSON.parse(storedDataList) : []);
  }, []);

  useEffect(() => {
    localStorage.setItem("testing", JSON.stringify(formData));
  }, [formData]);

  const updateFormData = (key, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const clearFormData = () => {
    setFormData({});
    localStorage.removeItem("testing");
  };

  const pushDataList = () => {
    let newData = [...data]
    newData.push(formData)
    setData(newData)

    localStorage.setItem("listData", JSON.stringify(newData));
  }

  return (
    <FormStorageContext.Provider
      value={{ formData, updateFormData, clearFormData, data, pushDataList }}
    >
      {children}
    </FormStorageContext.Provider>
  );
};
