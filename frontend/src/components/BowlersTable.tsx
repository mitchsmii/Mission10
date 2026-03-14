import { useEffect, useState } from 'react';

interface Bowler {
  bowlerFirstName: string;
  bowlerMiddleInit: string | null;
  bowlerLastName: string;
  teamName: string;
  bowlerAddress: string;
  bowlerCity: string;
  bowlerState: string;
  bowlerZip: string;
  bowlerPhoneNumber: string;
}

function BowlersTable() {
  const [bowlers, setBowlers] = useState<Bowler[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:5156/Bowlers')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch bowlers');
        return res.json();
      })
      .then((data: Bowler[]) => {
        setBowlers(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading bowlers...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <table border={1} cellPadding={8} cellSpacing={0}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Team</th>
          <th>Address</th>
          <th>City</th>
          <th>State</th>
          <th>Zip</th>
          <th>Phone</th>
        </tr>
      </thead>
      <tbody>
        {bowlers.map((bowler, index) => (
          <tr key={index}>
            <td>
              {bowler.bowlerFirstName}{' '}
              {bowler.bowlerMiddleInit ? bowler.bowlerMiddleInit + '. ' : ''}
              {bowler.bowlerLastName}
            </td>
            <td>{bowler.teamName}</td>
            <td>{bowler.bowlerAddress}</td>
            <td>{bowler.bowlerCity}</td>
            <td>{bowler.bowlerState}</td>
            <td>{bowler.bowlerZip}</td>
            <td>{bowler.bowlerPhoneNumber}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BowlersTable;
