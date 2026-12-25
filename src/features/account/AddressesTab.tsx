"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteAddress, getAddresses, saveAddress } from "../../lib/endpoints";
import { readMessage } from "../../lib/http";
import { egyptPhone } from "../../lib/rules";
import TextField from "../../ui/TextField";
import DeleteDialog from "../../ui/DeleteDialog";
import EmptyState from "../../ui/EmptyState";
import SaveButton from "./SaveButton";

const schema = yup.object({
  name: yup.string().trim().required("Give this address a name"),
  city: yup.string().trim().required("City is required"),
  details: yup.string().trim().required("Details are required").min(5, "Please write the full address"),
  phone: egyptPhone,
});

const blankAddress = { name: "", city: "", details: "", phone: "" };

const fields = [
  { name: "name", label: "Address Name", icon: "fa-tag", placeholder: "Home, Work..." },
  { name: "city", label: "City", icon: "fa-city", placeholder: "Cairo" },
  { name: "phone", label: "Phone", icon: "fa-phone", placeholder: "01xxxxxxxxx" },
  { name: "details", label: "Details", icon: "fa-location-dot", placeholder: "Street, building, floor" },
];

const AddressesTab = () => {
  const queries = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const { data = [], isLoading } = useQuery({ queryKey: ["my-addresses"], queryFn: getAddresses });
  const { register, handleSubmit, reset, formState } = useForm({ mode: "onTouched", resolver: yupResolver(schema), defaultValues: blankAddress });

  const refresh = () => queries.invalidateQueries({ queryKey: ["my-addresses"] });

  const addOne = async (values) => {
    try {
      await saveAddress(values);
      await refresh();
      toast.success("Address added");
      reset(blankAddress);
      setFormOpen(false);
    } catch (err) {
      toast.error(readMessage(err));
    }
  };

  const removal = useMutation({
    mutationFn: (id: string) => deleteAddress(id),
    onSuccess: async () => {
      await refresh();
      toast.success("Address removed");
      setToDelete(null);
    },
    onError: (err) => toast.error(readMessage(err)),
  });

  let list = (
    <div className="grid sm:grid-cols-2 gap-4">
      {data.map((a) => (
        <div key={a._id} className="rounded-xl border border-gray-100 p-5 flex justify-between gap-3">
          <div>
            <p className="font-bold text-gray-800"><i className="fa-solid fa-location-dot text-brand mr-2"></i>{a.name}</p>
            <p className="text-sm text-gray-500 mt-2">{a.details}</p>
            <p className="text-sm text-gray-500">{a.city}</p>
            <p className="text-xs text-gray-400 mt-1"><i className="fa-solid fa-phone mr-1"></i>{a.phone}</p>
          </div>
          <button onClick={() => setToDelete(a)} title="Delete" className="w-[36px] h-[36px] rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white cursor-pointer shrink-0">
            <i className="fa-solid fa-trash-can text-sm"></i>
          </button>
        </div>
      ))}
    </div>
  );
  if (!data.length) list = <EmptyState compact icon="fa-location-dot" title="No saved addresses" text="Add an address to make checkout faster." />;
  if (isLoading) list = <p className="text-sm text-gray-400"><i className="fa-solid fa-spinner fa-spin mr-2"></i>Loading addresses...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">My Addresses</h2>
        <button onClick={() => setFormOpen((v) => !v)} className="h-[40px] px-4 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold cursor-pointer">
          <i className={`fa-solid ${formOpen ? "fa-xmark" : "fa-plus"} mr-2`}></i>{formOpen ? "Cancel" : "Add Address"}
        </button>
      </div>
      {formOpen && (
        <form onSubmit={handleSubmit(addOne)} noValidate className="grid sm:grid-cols-2 gap-4 bg-gray-50 rounded-xl p-5 mb-6">
          {fields.map(({ name, ...rest }: any) => (
            <TextField key={name} field={register(name as any)} error={(formState.errors as any)[name]?.message} {...rest} />
          ))}
          <div className="sm:col-span-2"><SaveButton busy={formState.isSubmitting}><i className="fa-solid fa-check"></i> Save Address</SaveButton></div>
        </form>
      )}
      {list}
      <DeleteDialog
        show={!!toDelete}
        heading="Delete Address?"
        message={`Delete "${toDelete?.name}" from your addresses?`}
        okText="Delete"
        onCancel={() => setToDelete(null)}
        onOk={() => removal.mutate(toDelete._id)}
        working={removal.isPending}
      />
    </div>
  );
};

export default AddressesTab;
