import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { Button } from "./button";
import { useState } from "react";
import Modal from "./Modal";
import NewClientForm from "./NewClientForm";
import NewEpisodeForm from "./NewEpisodeForm";
import NewTaskForm from "./NewTaskForm";

export default function (){
      const [openClient, setOpenClient] = useState(false);
  const [openEpisode, setOpenEpisode] = useState(false);
   const [openTask, setOpenTask] = useState(false);
  const handleSaveClient = (client: {
    name: string;
    email: string;
    company: string;
  }) => {
    console.log("Saved client:", client);
    setOpenClient(false);
  };

  const [name, setName] = useState("");

  const handleSave = () => {
    console.log("New Client:", name);
    setName("");
  };
return(
    <div>
<DropdownMenu >
  <DropdownMenuTrigger asChild>
    
   
    <Button className="cursor-pointer" variant="grey" >+ New</Button>
   
    
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem  className="cursor-pointer" onClick={() => setOpenClient(true)}>➕ New Client</DropdownMenuItem>

    <DropdownMenuItem className="cursor-pointer" onClick={() => setOpenEpisode(true)}>🎙️ New Episode</DropdownMenuItem>
    <DropdownMenuItem className="cursor-pointer" onClick={() => setOpenTask(true)}>📅 New Task</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

        <Modal isOpen={openClient} onClose={() => setOpenClient(false)} title="Add New Client">
            <NewClientForm 
       
          onDone={() => setOpenEpisode(false)}/></Modal>
          <Modal isOpen={openEpisode} onClose={() => setOpenEpisode(false)} title="Add New Episode">
            <NewEpisodeForm
       
          onDone={() => setOpenEpisode(false)}/></Modal>
            <Modal isOpen={openTask} onClose={() => setOpenTask(false)} title="Add New Episode">
            <NewTaskForm
       
          onDone={() => setOpenTask(false)}/></Modal>


</div>
)
}