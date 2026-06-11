import { useEffect, useState } from "react"
import api from "../../services/api"
import WeaponForm from "../../assets/components/WeaponForm"
import WeaponTabela from "../../assets/components/WeaponTabela"

export default function WeaponsPage() {
    const [weapons, setWeapons] = useState([])
    const [name, setName] = useState('')
    const [category, setCategory] = useState('')
    const [damage, setDamage] = useState('')
    const [price, setPrice] = useState('')
    const [editingId, setEditingId] = useState(null)

    async function buscarWeapons() {
        try {
            const response = await api.get('/weapons')
            setWeapons(response.data);
        } catch (error) {
            console.error("Erro ao buscar armas:", error);
        }
    }


    useEffect(() => {
        buscarWeapons()
    }, []);

    async function cadastrarWeapon(event) {
        event.preventDefault()

        if(name.trim() === '' || category.trim() === '' || damage === '' || price === '') {
            alert('Todos os campos são obrigatórios!')
            return;
        }

        try {
            if (editingId) {
                // Atualizar arma existente
                await api.put(`/weapons/${editingId}`, {
                    name,
                    category,
                    damage: Number(damage),
                    price: Number(price)
                })
                setEditingId(null)
            } else {
                // Criar nova arma
                await api.post('/weapons', {
                    name,
                    category,
                    damage: Number(damage),
                    price: Number(price)
                })
            }
            
            setName('')
            setCategory('')
            setDamage('')
            setPrice('')
            buscarWeapons()
        } catch (error) {
            console.error("Erro ao salvar arma:", error);
            alert("Erro ao salvar arma.");
        }
    }

    async function removerWeapon(id) {
        if(window.confirm('Tem certeza que deseja remover esta arma?')) {
            try {
                await api.delete(`/weapons/${id}`)
                buscarWeapons()
            } catch (error) {
                console.error("Erro ao remover arma:", error);
                alert("Erro ao remover arma.");
            }
        }
    }

    function editarWeapon(weapon) {
        setEditingId(weapon.id)
        setName(weapon.name)
        setCategory(weapon.category)
        setDamage(weapon.damage)
        setPrice(weapon.price)
    }

    function cancelarEdicao() {
        setEditingId(null)
        setName('')
        setCategory('')
        setDamage('')
        setPrice('')
    }

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-12 mx-auto">
        <div className="flex flex-col text-center w-full mb-10">
          <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">
            Arsenal de Armas
          </h1>

          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
            Cadastre novas armas no arsenal e visualize os dados do backend.
          </p>
        </div>

        <WeaponForm
          name={name} setName={setName}
          category={category} setCategory={setCategory}
          damage={damage} setDamage={setDamage}
          price={price} setPrice={setPrice}
          cadastrarWeapon={cadastrarWeapon}
          isEditing={!!editingId}
          cancelarEdicao={cancelarEdicao}
        />

        <WeaponTabela 
          weapons={weapons} 
          removerWeapon={removerWeapon} 
          editarWeapon={editarWeapon} 
        />
      </div>
    </section>
  )
}