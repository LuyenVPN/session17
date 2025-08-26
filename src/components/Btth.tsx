import { useState } from 'react';

type Job = {
  id: number;
  title: string;
  status: boolean;
};

export default function Btth() {
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      title: 'học reactjs hook',
      status: true,
    },
    {
      id: 2,
      title: 'cầu lông',
      status: false,
    },
    {
      id: 3,
      title: 'học C++',
      status: true,
    },
  ]);

  // 1. Hiển thị - Hoàn thành

  // bước 2.1
  const [taskName, setTaskName] = useState<string>('');

  // const [ state, hàm set lại state ] = useState<kiểu dữ liệu của state>( giá trị ban đầu );

  // bước 2.2
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTaskName(e.target.value);
  };

  // bước 2.3
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // bước 2.3.1 - validate (rỗng và trùng)
    if (taskName === '') {
      alert('Nội dung công việc không được để trống');
      return;
    }
    // check trùng
    // dùng some -> boolean
    const isExist = jobs.some((item) => item.title === taskName);
    if (isExist) {
      alert('Nội dung công việc đã tồn tại');
      return;
    }

    // bước 2.3.2 - tạo object
    const newJob: Job = {
      id: new Date().getTime(),
      title: taskName,
      status: false, // công việc mới ko thể hoàn thành luôn được
    };

    // bước 2.3.3 - thêm

    // const cloneJobs = [...jobs];
    // cloneJobs.push(newJob);
    // setJobs(cloneJobs);
    setJobs([...jobs, newJob]);

    // bước 2.3.4 - xóa dữ liệu ở ô input
    setTaskName('');
  };

  // 2. Thêm - By 2
  /**
   *    2.1 - tạo ra state lưu trữ nội dung ô input
   *    2.2 - sự kiện onChange -> lấy nội dung
   *    2.3 - sự kiện onSubmit -> dừng sự kiện mặc định của form (bị reload lại trang)
   *          2.3.1 - validate dữ liệu (rỗng và trùng taskName)
   *          2.3.2 - tạo object task { id, name, status }
   *          2.3.3 - thêm nó vào state setJobs() - hỗ trợ re-render
   *          2.3.4 - xóa dữ liệu ở ô input
   */

  // 3. Xóa

  /**
   * 2.1 - gán sự kiện onClick - gửi id đối tượng đó thực hiện xóa
   * 2.2 - thực hiện xóa bằng splice() | filter() - nhớ sử dụng setJobs() - re-render giao diện
   */
  // bước 2.1
  const handleDelete = (idDelete: number) => {
    // bước 2.2 - thiếu confirm
    const result = confirm('Bạn có chắc chắn muốn xóa hay không');
    if (result) {
      setJobs(jobs.filter((item) => item.id != idDelete));
    }
  };

  return (
    <section className="vh-100 gradient-custom">
      <div className="container py-5 h-100">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col col-xl-10">
            <div className="card">
              <div className="card-body p-5">
                <h3 style={{ textAlign: 'center', marginBottom: 40 }}>Quản lý công việc</h3>
                {/* form thêm mới */}
                <form onSubmit={handleSubmit} className="d-flex justify-content-center align-items-center mb-4">
                  <div className="form-outline flex-fill">
                    <input type="text" id="form2" className="form-control" value={taskName} onChange={handleChange} />
                    <label className="form-label" htmlFor="form2">
                      Thêm công việc
                    </label>
                  </div>
                  <button type="submit" className="btn btn-info ms-2">
                    Thêm
                  </button>
                </form>
                {/* Tabs navs */}
                <ul className="nav nav-tabs mb-4 pb-2" id="ex1" role="tablist">
                  <li className="nav-item" role="presentation">
                    <a className="nav-link active">Tất cả công việc</a>
                  </li>
                </ul>
                {/* Tabs navs */}
                {/* Tabs content */}
                <div className="tab-content">
                  <div className="tab-pane fade show active">
                    <ul className="list-group mb-0">
                      {jobs.map((item, index) => {
                        return (
                          <li
                            key={index}
                            className="list-group-item d-flex align-items-center border-0 mb-2 rounded justify-content-between"
                            style={{ backgroundColor: '#f4f6f7' }}
                          >
                            <div>
                              <input className="form-check-input me-2" type="checkbox" checked={item.status} />
                              {item.status ? (
                                <span style={{ textDecoration: 'line-through' }}>{item.title}</span>
                              ) : (
                                <span>{item.title}</span>
                              )}
                            </div>
                            <div>
                              <a href="#!" className="text-info" title="Sửa công việc">
                                <i className="fas fa-pencil-alt me-3" />
                              </a>
                              <a
                                onClick={() => handleDelete(item.id)}
                                href="#!"
                                className="text-danger"
                                title="Xóa công việc"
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}