export default function WeaponTabela({ weapons, removerWeapon, editarWeapon }) {
  return (
    <div className="lg:w-2/3 w-full mx-auto overflow-auto">
      <table className="table-auto w-full text-left whitespace-no-wrap">
        <thead>
          <tr>
            <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-900 text-sm bg-gray-100 rounded-tl rounded-bl">
              ID
            </th>
            <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-900 text-sm bg-gray-100">
              Nome da Arma
            </th>
            <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-900 text-sm bg-gray-100">
              Categoria
            </th>
            <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-900 text-sm bg-gray-100">
              Dano
            </th>
            <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-900 text-sm bg-gray-100">
              Preço
            </th>
            <th className="px-4 py-3 title-font tracking-wider font-medium text-gray-900 text-sm bg-gray-100 rounded-tr rounded-br">
              Ações
            </th>
          </tr>
        </thead>
        <tbody>
          {weapons.map((weapon) => (
            <tr key={weapon.id}>
              <td className="px-4 py-3 border-b-2 border-gray-200">{weapon.id}</td>
              <td className="px-4 py-3 border-b-2 border-gray-200">{weapon.name}</td>
              <td className="px-4 py-3 border-b-2 border-gray-200">{weapon.category}</td>
              <td className="px-4 py-3 border-b-2 border-gray-200">{weapon.damage}</td>
              <td className="px-4 py-3 border-b-2 border-gray-200">${weapon.price}</td>
              <td className="px-4 py-3 border-b-2 border-gray-200">
                <button onClick={() => editarWeapon(weapon)} style={{ marginRight: '10px', fontWeight: 'bold' }}>
                  Editar
                </button>
                <button onClick={() => removerWeapon(weapon.id)} style={{ color: 'red' }}>
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}