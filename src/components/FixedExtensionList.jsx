import { useState, useEffect } from 'react';
import {getFixedExtensions, toggleFixedExtension} from '../api/extensionApi'

function FixedExtensionList() {
    const [fixedExtensions, setFixedExtensions] = useState([]);
  
    useEffect(() => {
        (async () => {
          try {
            const { data } = await getFixedExtensions();
            const list = Array.isArray(data)
              ? data
              : (data?.data ?? data?.list ?? data?.items ?? []);
            setFixedExtensions(Array.isArray(list) ? list : []);
          } catch (e) {
            console.error(e);
            alert('고정 확장자 목록을 불러오는 중 오류가 발생했습니다.');
          }
        })();
      }, []);
  
    const handleToggle = async (currentCheck, extensionName) => {
      const newCheck = !currentCheck;
      try {
        await toggleFixedExtension(newCheck, extensionName);
        setFixedExtensions(prev =>
          prev.map(ext =>
            ext.extensionName === extensionName ? { ...ext, check: newCheck } : ext
          )
        );
      } catch (error) {
        alert('확장자 상태 변경 중 오류가 발생했습니다.');
      }
    };
  
    return (
      <div className="flex flex-wrap gap-3">
        {fixedExtensions.map(ext => (
          <label key={ext.extensionName} className="inline-flex items-center space-x-2">
            <input
              type="checkbox"
              className="h-4 w-4 text-blue-600" 
              checked={ext.check || false}
              onChange={() => handleToggle(ext.check, ext.extensionName)}
            />
            <span className="text-gray-700">{ext.extensionName}</span>
          </label>
        ))}
      </div>
    );
  }
  
  export default FixedExtensionList;