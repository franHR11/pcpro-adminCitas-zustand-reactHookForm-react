export type Patient = {
id: string
name: string
caretaker: string
telefono: number
email: string
date: Date
symptoms: string
}

export type DraftPatient = Omit<Patient, 'id'>