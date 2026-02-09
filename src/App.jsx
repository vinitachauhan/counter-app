import { useState } from 'react'
import Button from '@mui/material/Button'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import CountertopsIcon from '@mui/icons-material/Countertops'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    setCount(count + 1)
  }

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  const handleReset = () => {
    setCount(0)
  }

  return (
    <div className='app'>
      <div className='container'>
        <div
          className='total_amount_card'
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(253,230,90,1), rgba(204,254,87,1))',
          }}
        >
          <div className='right'>
            <CountertopsIcon style={{ fontSize: 40 }} />
            <h1>Counter App</h1>
            <p className="count-display">Count: {count}</p>
            <div className="buttons">
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={handleIncrement}
              >
                Increment
              </Button>
              <Button
                variant="contained"
                color="secondary"
                startIcon={<RemoveIcon />}
                onClick={handleDecrement}
              >
                Decrement
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<RestartAltIcon />}
                onClick={handleReset}
              >
                Reset
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
