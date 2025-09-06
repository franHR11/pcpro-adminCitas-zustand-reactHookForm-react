import type { Patient } from "../types"
import PateientDetailItem from "./PateientDetailItem"
import { usePatientStore } from "../store"
import { toast } from 'react-toastify'

type PatientDetailProps = {
  patient: Patient
}

export default function PatientDetail({ patient }: PatientDetailProps) {

const deletePatient = usePatientStore((state) => state.deletePatient)
const editPatient = usePatientStore((state) => state.editPatient)
const handleClick = () =>  {
   deletePatient(patient.id)
   toast.error('Paciente Eliminado Correctamente')
}

  return (
    <div className=" mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
      <PateientDetailItem
        label='ID'
        data={patient.id}
      />

      <PateientDetailItem
        label='Nombre'
        data={patient.name}
      />

      <PateientDetailItem
        label='Propietario'
        data={patient.caretaker}
      />

      <PateientDetailItem
        label='Telefono'
        data={patient.telefono}
      />

      <PateientDetailItem
        label='Email'
        data={patient.email}
      />

      <PateientDetailItem
        label='Fecha'
        data={patient.date.toString()}
      />

      <PateientDetailItem
        label='Sintomas'
        data={patient.symptoms}
      />

      <div className="flex flex-col lg:flex-row justify-between gap-3 mt-10">
        <button
          className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg cursor-pointer"
          type="button"
          onClick={() => editPatient(patient.id)}
        >
          Editar
        </button>

                <button
          className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg cursor-pointer"
          type="button"
          onClick={handleClick}
        >
          Eliminar
        </button>
      </div>


    </div>
  )
}
