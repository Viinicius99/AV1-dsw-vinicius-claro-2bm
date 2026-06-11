export default function WeaponForm({
  name, setName,
  category, setCategory,
  damage, setDamage,
  price, setPrice,
  cadastrarWeapon,
  isEditing,
  cancelarEdicao
}) {
  return (
    <form
      onSubmit={cadastrarWeapon}
      className="lg:w-2/3 w-full mx-auto mb-8 flex flex-col gap-3"
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Nome da Arma (Ex: AK-47)"
          className="flex-1 bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 leading-8 transition-colors duration-200 ease-in-out"
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="flex-1 bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 leading-8 transition-colors duration-200 ease-in-out"
        >
          <option value="">Selecione a Categoria</option>
          <option value="Rifle">Rifle</option>
          <option value="Pistol">Pistola</option>
          <option value="SMG">SMG</option>
          <option value="Sniper">Sniper</option>
          <option value="Heavy">Pesada</option>
        </select>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="number"
          value={damage}
          onChange={(event) => setDamage(event.target.value)}
          placeholder="Dano Base"
          className="flex-1 bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 leading-8 transition-colors duration-200 ease-in-out"
        />

        <input
          type="number"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          placeholder="Preço (Ex: 2700)"
          className="flex-1 bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 leading-8 transition-colors duration-200 ease-in-out"
        />
      </div>

      <div className="flex gap-3 w-full sm:w-auto self-center">
        <button type="submit">
          {isEditing ? "Atualizar Arma" : "Adicionar Arma"}
        </button>
        {isEditing && (
          <button type="button" onClick={cancelarEdicao}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}