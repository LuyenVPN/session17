import { useState } from "react";

type Job = {
  id: number;
  title: string;
  status: boolean;
};

export default function Btth() {
  const [jobs, setJobs] = useState<Job[]>([
    { id: 1, title: "Code", status: false },
    { id: 2, title: "Quet nha", status: false },
    { id: 3, title: "Giat quan ao", status: false },
    { id: 4, title: "Lau nha", status: false },
  ]);
  const [error, setError] = useState<string>("");
  const [taskName, setTaskName] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTaskName(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTaskName("");

    if (taskName === "") {
      setError("Ten cong viec khong duoc de trong");
      return;
    }

    const isExist = jobs.some((item) => item.title === taskName);
    if (isExist) {
      setError("Ten cong viec khong duoc phep trung");
      return;
    }

    const newJob: Job = {
      id: new Date().getTime(),
      title: taskName,
      status: false,
    };

    setJobs([...jobs, newJob]);
    setTaskName("");
    setError("");
  };

  const handleDelete = (idDelete: number) => {
    const result = confirm("Ban co chac chan muon xoa hay khong");
    if (result) {
      setJobs(jobs.filter((item) => item.id !== idDelete));
    }
  };

  // Hàm đổi trạng thái hoàn thành
  const handleToggleStatus = (id: number) => {
    setJobs(jobs.map(job =>
      job.id === id ? { ...job, status: !job.status } : job
    ));
  };

  // Đếm số công việc hoàn thành
  const completedCount = jobs.filter(job => job.status).length;

  return (
    <section className="vh-100 gradient-custom">
      <div className="container py-5 h-100">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col col-xl-10">
            <div className="card">
              <div className="card-body p-5">
                <h3 style={{ textAlign: "center", marginBottom: 40 }}>
                  Quan ly cong viec
                </h3>
                {/* form them moi */}
                <form
                  onSubmit={handleSubmit}
                  className="d-flex justify-content-center align-items-center mb-4"
                >
                  <div className="form-outline flex-fill">
                    <input
                      type="text"
                      id="form2"
                      className="form-control"
                      value={taskName}
                      onChange={handleChange}
                    />
                    <label className="form-label" htmlFor="form2">
                      Them cong viec
                    </label>
                  </div>
                  <button type="submit" className="btn btn-info ms-2">
                    Them
                  </button>
                </form>
                <p style={{ color: "red" }}>{error}</p>
                {/* Tabs navs */}
                <ul className="nav nav-tabs mb-4 pb-2" id="ex1" role="tablist">
                  <li className="nav-item" role="presentation">
                    <a className="nav-link active">Tat ca cong viec</a>
                  </li>
                </ul>
                {/* Tabs content */}
                <div className="tab-content">
                  <div className="tab-pane fade show active">
                    <ul className="list-group mb-0">
                      {jobs.map((item, index) => {
                        return (
                          <li
                            key={index}
                            className="list-group-item d-flex align-items-center border-0 mb-2 rounded justify-content-between"
                            style={{ backgroundColor: "#f4f6f7" }}
                          >
                            <div>
                              <input
                                className="form-check-input me-2"
                                type="checkbox"
                                checked={item.status}
                                onChange={() => handleToggleStatus(item.id)}
                              />
                              <span style={item.status ? { textDecoration: "line-through" } : {}}>
                                {item.title}
                              </span>
                            </div>
                            <div>
                              <a
                                href="#!"
                                className="text-info"
                                title="Sua cong viec"
                              >
                                <i className="fas fa-pencil-alt me-3" />
                              </a>
                              <a
                                onClick={() => handleDelete(item.id)}
                                href="#!"
                                className="text-danger"
                                title="Xoa cong viec"
                              >
                                <i className="fas fa-trash-alt" />
                              </a>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
                {/* Tabs content */}
                <h5>Cong viec da hoan thanh:{completedCount}/{jobs.length}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
