import { useState } from "react";
import "./App.css";
type disk = {
  id: string;
  size: number;
};
type tower = {
  id: string;
  disks: disk[];
};
function App() {
  const [towers, setTowers] = useState<tower[]>([
    {
      id: "1",
      disks: [
        { id: "1", size: 1 },
        { id: "2", size: 2 },
        { id: "3", size: 3 },
      ],
    },
    { id: "2", disks: [] },
    { id: "3", disks: [] },
  ]);
  const [selectedTower, setSelectedTower] = useState<tower | null>(null);
  const handleSelection = (tower: tower) => {
    if (tower.disks.length === 0) {
      return;
    }
    setSelectedTower(tower);
  };

  const handleDroppinTower = (tower: tower) => {
    if (tower.id === selectedTower?.id) {
      setSelectedTower(null);
      return;
    }
    const lastDiskofSelectedTower = selectedTower?.disks[0];

    if (tower.disks.length === 0) {
      const mappingTowers = towers.map((eachTower) => {
        if (eachTower.id === selectedTower?.id) {
          return {
            ...selectedTower,
            disks: selectedTower.disks.filter(
              (eachDisk) => eachDisk.id !== lastDiskofSelectedTower?.id,
            ),
          };
        }
        if (eachTower.id === tower.id) {
          return {
            ...eachTower,
            disks: [lastDiskofSelectedTower, ...eachTower.disks],
          };
        }
        return eachTower;
      });
      setSelectedTower(null);
      setTowers(mappingTowers);
      return;
    }
    if (lastDiskofSelectedTower?.size < tower.disks[0].size) {
      const mappingTowers = towers.map((eachTower) => {
        if (eachTower.id === selectedTower?.id) {
          return {
            ...selectedTower,
            disks: selectedTower.disks.filter(
              (eachDisk) => eachDisk.id !== lastDiskofSelectedTower?.id,
            ),
          };
        }
        if (eachTower.id === tower.id) {
          return {
            ...eachTower,
            disks: [lastDiskofSelectedTower, ...eachTower.disks],
          };
        }
        return eachTower;
      });
      setSelectedTower(null);
      setTowers(mappingTowers);
    }
  };
  return (
    <div className="bg-amber-500 h-screen flex items-center justify-center">
      <div className="flex gap-100">
        {towers.map((tower) => {
          return (
            <div className="relative" key={tower.id}>
              <div
                onClick={
                  selectedTower
                    ? () => handleDroppinTower(tower)
                    : () => handleSelection(tower)
                }
                className=" w-1.5 h-[200px]"
                style={{
                  backgroundColor:
                    selectedTower?.id === tower.id
                      ? "red"
                      : "oklch(47.3% 0.137 46.201)",
                }}
              ></div>
              <div className="absolute flex flex-col bottom-0">
                {tower.disks.map((disk) => {
                  return (
                    <div
                      key={disk.id}
                      className="  h-10 border-4 border-blue-600 "
                      style={{ width: disk.size * 20 }}
                    ></div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
