// import { useState } from 'react';
// import axios from 'axios';

// function App() {

//   const [pan, setPan] = useState('');
//   const [applicationNo, setApplicationNo] = useState('');
//   const [result, setResult] = useState(null);

//   const handleSubmit = async () => {

//     try {

//       const response = await axios.post(
//         'http://localhost:5000/check-status',
//         {
//           pan,
//           applicationNo
//         }
//       );

//       setResult(response.data);

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div style={{ padding: '20px' }}>

//       <h2>IPO Status Checker</h2>

//       <input
//         type="text"
//         placeholder="PAN Number"
//         value={pan}
//         onChange={(e) => setPan(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="text"
//         placeholder="Application Number"
//         value={applicationNo}
//         onChange={(e) => setApplicationNo(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={handleSubmit}>
//         Check Status
//       </button>

//       <br /><br />

//       {
//         result && (
//           <pre>
//             {JSON.stringify(result, null, 2)}
//           </pre>
//         )
//       }

//     </div>
//   );
// }

// export default App;
import { useState } from 'react';

function App() {

  const [pan, setPan] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const checkStatus = async () => {

    try {

      setLoading(true);
      setResult('');

      const response = await fetch('http://localhost:5000/check-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          pan: pan
        })
      });

      const data = await response.json();

      console.log(data);

      setResult(data.result || data.data);

    } catch (error) {

      console.log(error);

      setResult('Something went wrong');

    } finally {

      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: '40px',
        fontFamily: 'Arial'
      }}
    >

      <h1>IPO Status Checker</h1>

      <input
        type="text"
        placeholder="Enter PAN Number"
        value={pan}
        onChange={(e) => setPan(e.target.value)}
        style={{
          padding: '10px',
          width: '300px',
          marginRight: '10px'
        }}
      />

      <button
        onClick={checkStatus}
        style={{
          padding: '10px 20px',
          cursor: 'pointer'
        }}
      >
        Check Status
      </button>

      <div style={{ marginTop: '30px' }}>

        {loading && <h3>Checking...</h3>}

        {!loading && result && (
          <div>
            <h3>Result:</h3>
            <p>{result}</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default App;