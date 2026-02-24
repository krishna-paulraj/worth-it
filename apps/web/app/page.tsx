"use client";
import axios from "axios";
import { useEffect, useState } from "react";

import Image from "next/image";

export default function Home() {
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}`);
      console.log(res);
      setData(res.data);
    };

    fetchData();
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Response from BE: {data}</h1>
    </div>
  );
}
