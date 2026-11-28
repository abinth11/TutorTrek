import React, { useState, useEffect } from "react";
import { Field, ErrorMessage } from "formik";
import Select from "react-select";
import { getAllCategories } from "../../../api/endpoints/category";

interface Category {
  name: string;
  description: string;
}

const SelectInterest: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getAllCategories()
      .then((response) => {
        if (!cancelled) {
          setCategories(Array.isArray(response?.data) ? response.data : []);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCategories([]);
          setLoadFailed(true);
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <div className='flex items-baseline justify-between gap-2 mb-1.5'>
        <label
          htmlFor='interests-select'
          className='block text-[13px] font-medium text-[#1D1D1F]'
        >
          Learning interests
        </label>
        <span className='text-[12px] text-[#6E6E73]'>Optional</span>
      </div>

      {isLoading ? (
        <div
          aria-live='polite'
          className='min-h-[44px] rounded-xl border border-black/[0.08] bg-[#F5F5F7] px-3.5 flex items-center text-[13px] text-[#6E6E73]'
        >
          Loading topics...
        </div>
      ) : loadFailed || categories.length === 0 ? (
        <p className='rounded-xl border border-black/[0.08] bg-[#F5F5F7]/70 px-3.5 py-2.5 text-[13px] text-[#515154]'>
          Topic options are currently unavailable. You can still create your
          account and explore all topics after signing in.
        </p>
      ) : (
        <Field
          inputId='interests-select'
          name='interests'
          component={CustomSelect}
          placeholder='Select topics you want to explore...'
          options={categories.map((category) => ({
            value: category?.name,
            label: category?.name,
          }))}
        />
      )}

      <ErrorMessage
        name='interests'
        component='div'
        className='text-[#C62828] text-[12px] mt-1'
      />
    </div>
  );
};

const CustomSelect = ({ field, form, options, ...props }: any) => {
  const handleChange = (selectedOption: any) => {
    form.setFieldValue(field?.name, selectedOption || []);
  };

  return (
    <Select
      {...field}
      {...props}
      options={options}
      isMulti
      onChange={handleChange}
      styles={{
        control: (base, state) => ({
          ...base,
          minHeight: "44px",
          borderRadius: "0.75rem",
          borderColor: state.isFocused ? "#0071E3" : "rgba(0,0,0,0.12)",
          boxShadow: state.isFocused
            ? "0 0 0 4px rgba(0, 113, 227, 0.14)"
            : "none",
          "&:hover": {
            borderColor: state.isFocused ? "#0071E3" : "rgba(0,0,0,0.22)",
          },
          fontSize: "0.9375rem",
        }),
        multiValue: (base) => ({
          ...base,
          borderRadius: "9999px",
          backgroundColor: "#F5F5F7",
          paddingLeft: "4px",
        }),
        multiValueLabel: (base) => ({
          ...base,
          color: "#1D1D1F",
          fontSize: "12px",
          fontWeight: 500,
        }),
      }}
    />
  );
};

export default SelectInterest;
