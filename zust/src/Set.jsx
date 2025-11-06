import {create} from 'zustand'
import { useUserStore } from './Store';
function Set(){
const { username, setUsername } = useUserStore();

  return (
    <div className='div'>
      <input className='inbox'
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter name"
      />
      <p className='para'>Hello, {username ||'Your Name'} </p>
    </div>
  );
}

  export default Set ;