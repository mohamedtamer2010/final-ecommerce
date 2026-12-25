"use client";

const DeleteDialog = ({ show, heading, message, okText = "Remove", onOk, onCancel, working }: any) =>
  show ? (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4" onClick={onCancel}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-7 text-center" onClick={(e) => e.stopPropagation()}>
        <div className="w-[56px] h-[56px] rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4">
          <i className="fa-solid fa-trash-can text-xl"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800">{heading}</h3>
        <p className="text-sm text-gray-500 mt-2 mb-6">{message}</p>
        <div className="flex justify-center gap-3">
          <button onClick={onCancel} className="px-5 py-2 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 cursor-pointer">
            Cancel
          </button>
          <button
            onClick={onOk}
            disabled={working}
            className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
          >
            {working ? <i className="fa-solid fa-spinner fa-spin"></i> : okText}
          </button>
        </div>
      </div>
    </div>
  ) : null;

export default DeleteDialog;
