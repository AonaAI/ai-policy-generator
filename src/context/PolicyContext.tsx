"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { PolicyFormData, INITIAL_FORM_DATA } from "@/lib/types";

interface PolicyContextType {
  formData: PolicyFormData;
  setFormData: React.Dispatch<React.SetStateAction<PolicyFormData>>;
  generatedPolicy: string;
  setGeneratedPolicy: React.Dispatch<React.SetStateAction<string>>;
  resetForm: () => void;
}

const PolicyContext = createContext<PolicyContextType | undefined>(undefined);

export function PolicyProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<PolicyFormData>(INITIAL_FORM_DATA);
  const [generatedPolicy, setGeneratedPolicy] = useState<string>("");

  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setGeneratedPolicy("");
  };

  return (
    <PolicyContext.Provider
      value={{
        formData,
        setFormData,
        generatedPolicy,
        setGeneratedPolicy,
        resetForm,
      }}
    >
      {children}
    </PolicyContext.Provider>
  );
}

export function usePolicyContext() {
  const context = useContext(PolicyContext);
  if (!context) {
    throw new Error("usePolicyContext must be used within a PolicyProvider");
  }
  return context;
}
