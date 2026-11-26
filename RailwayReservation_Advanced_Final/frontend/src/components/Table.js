import React from "react";

export const Table = ({ data, columns }) => {
  if (!data || data.length === 0) return <p>No data available</p>;

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "16px" }}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.key}
              style={{
                padding: "12px 16px",
                border: "1px solid #ccd3df",
                background: "#f1f3f6",
                textAlign: "left",
                fontWeight: "500",
                color: "#14213d",
              }}
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id} style={{ borderBottom: "1px solid #e0e6ef" }}>
            {columns.map((col) => (
              <td
                key={col.key}
                style={{
                  padding: "12px 16px",
                  border: "1px solid #ccd3df",
                  color: "#14213d",
                }}
              >
                {row[col.key] !== undefined ? row[col.key] : "-"}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};