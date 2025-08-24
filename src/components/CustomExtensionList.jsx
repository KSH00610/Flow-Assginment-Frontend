import { useState, useEffect } from 'react';
import { getCustomExtensions, createExtension, deleteExtension } from '../api/extensionApi';

function CustomExtensionList() {
    const [customExtensions, setCustomExtensions] = useState([]);
    const [newExtension, setNewExtension] = useState('');

    const extractList = (data) => {

        if (Array.isArray(data)) return data;

        if (data && Array.isArray(data.extensionList)) return data.extensionList;
        if (data && Array.isArray(data.data))          return data.data;
        if (data && Array.isArray(data.items))         return data.items;

        return [];
    };

    const normalizeList = (list) =>
        list.map((ext) =>
        typeof ext === 'string'
            ? { extensionId: null, extensionName: ext }
            : { extensionId: ext.extensionId ?? null, extensionName: ext.extensionName }
        );
    
    const fetchCustomExtensions = async () => {
        try {
        const { data } = await getCustomExtensions();
        const list = extractList(data);
        setCustomExtensions(normalizeList(list)); 
        } catch (error) {
        console.error(error);
        alert('커스텀 확장자 목록을 불러오는 중 오류가 발생했습니다.');
        setCustomExtensions([]); 
        }
    };

  useEffect(() => {
    fetchCustomExtensions();
  }, []);

  const handleInputChange = (e) => {
    setNewExtension(e.target.value);
  };

  const handleAddExtension = async () => {
    if (!newExtension.trim()) {
      alert('확장자명을 입력해 주세요.');
      return;
    }
    try {
      await createExtension(newExtension.trim());
      alert('확장자가 추가되었습니다.');
      setNewExtension('');
      fetchCustomExtensions();
    } catch (error) {
      const message = error.response?.data?.message || '확장자 추가 중 오류가 발생했습니다.';
      alert(message);
    }
  };

  const handleDeleteExtension = async (id) => {
    try {
      await deleteExtension(id);
      alert('확장자가 삭제되었습니다.');
      setCustomExtensions(prev => prev.filter(ext => ext.extensionId !== id));
    } catch (error) {
      alert('확장자 삭제 중 오류가 발생했습니다.');
    }
  };

  return (
    <div>
      <div className="flex items-center space-x-2">
        <input
          type="text"
          className="flex-1 border border-gray-300 rounded px-2 py-1"
          placeholder="확장자 입력"
          value={newExtension}
          onChange={handleInputChange}
        />
        <button
          className="px-4 py-1 bg-blue-500 text-white rounded disabled:opacity-50"
          onClick={handleAddExtension}
          disabled={!newExtension.trim()}
        >
          + 추가
        </button>
      </div>

      <div className="border border-gray-300 rounded mt-4 p-3">

        <div className="text-sm text-gray-600 mb-2">
          {customExtensions.length}/200
        </div>

        <div className="flex flex-wrap gap-2">
          {customExtensions.map(ext => (
            <div
              key={ext.extensionId}
              className="flex items-center bg-gray-100 text-gray-800 px-2 py-1 rounded"
            >
              <span>{ext.extensionName}</span>
              <button
                className="ml-2 text-red-500"
                onClick={() => handleDeleteExtension(ext.extensionId)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CustomExtensionList;
