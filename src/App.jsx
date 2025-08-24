import FixedExtensionList from './components/FixedExtensionList';
import CustomExtensionList from './components/CustomExtensionList';

function App() {
  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
      <h2 className="text-lg font-semibold mb-6">
        파일확장자에 따라 특정 형식의 파일을 첨부하거나 전송하지 못하도록 제한
      </h2>

      <div className="mb-8">
        <h3 className="font-medium text-base mb-3">고정 확장자</h3>
        <FixedExtensionList />
      </div>

      <div>
        <h3 className="font-medium text-base mb-3">커스텀 확장자</h3>
        <CustomExtensionList />
      </div>
    </div>
  );
}

export default App;
