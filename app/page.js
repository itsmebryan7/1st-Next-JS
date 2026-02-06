'use client';
import { use, useState } from "react";
export default function Home() {
  // for managing username and message 
  const [type, setType] = useState({
    username: "",
    message: "",
    
  });

    const [updateType, setUpdateType] = useState({
    username: "",
    message: "",
  });
  
    const [posts, setPosts] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

  return (
    <>
      <section>
        <div className="bg-gray-50 p-4 shadow-md rounded-md mb-8">
          <h2 className="text-xl font-bold mb-8">Whats on your mind?</h2>
          <input
            placeholder="Your username"
            className=" w-full px-4 py-2 mb-4 bg-gray-200 placeholder:italic"
            value={type.username}
            onChange={(e) => setType({
              // spread operator to keep the message value
              ...type, username: e.target.value})}
          />
        
          <input
            placeholder="input your message here"
            className="w-full px-4 py-2 bg-gray-200 placeholder:italic  "
            value={type.message}
            onChange={(e) => setType({
              // spread operator to keep the username value
              ...type, message: e.target.value})}
          />

          <button 
          onClick={(e)=>{setPosts([...posts,{
            username: type.username,
            message: type.message
            
          }

          ])
        
        setType({username:"", message:""})
      }}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Post
          </button>
        </div>
      </section>

      {/* simple timeline like facebook */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Timeline</h2>
        {posts.map((post,index)=>{
          return(
           <div key={index} className="space-y-4 mb-2">
          
              <div className="bg-gray-200 p-4 shadow-md rounded-md">
                {editIndex === index ? (
                  <>
                    <input
                      placeholder="input your username here"
                      className="w-full px-4 py-2 mb-2 bg-white placeholder:italic  "
                      value={updateType.username}
                      onChange={(e) => setUpdateType({...updateType, username: e.target.value})}
                    />
                    <input
                      placeholder="input your message here"
                      className="w-full px-4 py-2 bg-white placeholder:italic  "
                      value={updateType.message}
                      onChange={(e) => setUpdateType({...updateType, message: e.target.value})}
                    />
                  </>
                ) : null}
                {editIndex !== index ? (<> 
                <h3 className="font-semibold mb-2">
                  {post.username}</h3>
                <p>{post.message}</p></>):null}


        
                <button
                  onClick={(e) => {
                
                    setPosts(posts.filter((_, i) => i !== index));
                  }}
                  className="px-4 py-2 mr-3 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  Delete
                </button>
                
                {editIndex !== index ? (
                  
                  
            
                  <><button 
                  onClick={(e) => {
                    setUpdateType({
                      username: post.username,
                      message: post.message,
                    });
                    setEditIndex(index);}}
                className="px-4 py-2 bg-amber-600 text-white rounded-md">
                  
                  Edit
              </button>
                   
                  
                    
                  </>
                ) : null}  
                {editIndex === index ? (

                  <>
                    <button
                    onClick={(e) => {
                      const updatedPost = [...posts];

                        updatedPost[editIndex] = {
                          username: updateType.username,
                          message: updateType.message,
                        };

                        setPosts(updatedPost);
                        setEditIndex(null)

                    }}

                     className="px-4 py-2 bg-green-600  text-white rounded-md">
                      Save
                    </button>
                  </>
                  
                ) : null}    
              </div>
            </div>
          )

        })}
      </section>
    </>
  );
}