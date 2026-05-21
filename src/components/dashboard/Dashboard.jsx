import { useState } from "react";

import Card from "../common/Card";
import SearchBar from "../common/SearchBar";
import DataTable from "./DataTable";
import Tabs from "./Tabs";
import ChartSection from "./ChartSection";
import ProfileCard from "./ProfileCard";
import Notifications from "./Notifications";
import axios from "axios";
import { useEffect } from "react";
export default function Dashboard() {

  const [activeTab, setActiveTab] = useState("Overview");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {

  axios
    .get("https://jsonplaceholder.typicode.com/users")
    .then((response) => {

      setUsers(response.data);

    });

}, []);
useEffect(() => {

  axios
    .get("https://jsonplaceholder.typicode.com/users")
    .then((response) => {

      setUsers(response.data);

      setLoading(false);

    });

}, []);
if (loading) {

  return (

    <div className="text-center text-xl font-bold">

      Loading...

    </div>

  );
}

  const data = [
    {
      title: "Total Users",
      value: "12,450",
    },

    {
      title: "Revenue",
      value: "$45,200",
    },

    {
      title: "Orders",
      value: "1,240",
    },

    {
      title: "Growth",
      value: "18%",
    },
  ];

  return (

    <div>

      <Tabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="mb-6">
        <SearchBar />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

        {data.map((item, index) => (

          <Card
            key={index}
            title={item.title}
            value={item.value}
          />

        ))}

      </div>

      <DataTable />
      <ChartSection />
      <ProfileCard />
      <Notifications />

    </div>
  );
}