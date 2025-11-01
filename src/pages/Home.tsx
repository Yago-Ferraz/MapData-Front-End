import React, { useEffect, useState } from 'react';


const Home: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Lista de Usuários</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name} - {user.email}</li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
