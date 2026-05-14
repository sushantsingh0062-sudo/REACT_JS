function StatusBadge({ status }) {

  return (

    <span
      className={`px-4 py-2 rounded-full text-sm font-bold
      ${
        status === "LIVE"
          ? "bg-red-500 text-white"
          : "bg-green-500 text-white"
      }`}
    >

      {status}

    </span>
  );
}

export default StatusBadge;