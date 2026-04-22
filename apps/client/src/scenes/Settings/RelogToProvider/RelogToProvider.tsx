import { Button } from "@mui/material";
import TitleCard from "../../../components/TitleCard";
import { getLoginUrl } from "../../../services/tools";
import SettingLine from "../SettingLine";

export default function RelogToProvider() {
  return (
    <TitleCard title="Miscellaneous">
      <SettingLine
        left="Relog to Spotify"
        right={
          <Button>
            <a href={getLoginUrl()}>Relog</a>
          </Button>
        }
      />
    </TitleCard>
  );
}
