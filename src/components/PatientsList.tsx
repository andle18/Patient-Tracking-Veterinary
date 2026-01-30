import { usePatientStore } from "../store/store";
import PatientDetails from "./PatientDetails";

export default function PatientsList() {
  const patients = usePatientStore((state) => state.patients);

  return (
    <div className=" md:w-1/2 lg:h-3/5 md:h-screen overflow-scroll">
      {patients.length ? (
        <>
        <h2 className=" font-black text-3xl text-center">Patient List</h2>
        <p className=" text-xl mt-5 mb-10 text-center">
          Manage your {''}
          <span className=" text-indigo-600 font-bold">patients & appointments</span>
        </p>
        {patients.map( patient => (
          <PatientDetails
          key={patient.id}
          patient={patient}
          />
        ))}
        </>
      ) : (
        <>
          <h2 className=" font-black text-3xl text-center">
            No patients found
          </h2>
          <p className=" text-xl mt-5 mb-10 text-center">
            Start by adding patients. {""}
            <span className=" text-indigo-600 font-bold">
              and they will appear here.
            </span>
          </p>
        </>
      )}
    </div>
  );
}
