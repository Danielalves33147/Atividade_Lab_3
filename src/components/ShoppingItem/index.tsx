import { Text, TouchableOpacity, View } from "react-native";
import { Trash2 } from "lucide-react-native";

import { Item } from "@/types/Item";
import { StatusIcon } from "@/components/StatusIcon";

import { styles } from "./styles";

type Props = {
  item: Item;
  onToggleStatus: () => void;
  onRemove: () => void;
};

export function ShoppingItem({ item, onToggleStatus, onRemove }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.info}
        activeOpacity={0.7}
        onPress={onToggleStatus}
      >
        <StatusIcon status={item.status} />

        <Text style={styles.name}>
          {item.name}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onRemove}
      >
        <Trash2 size={18} color="#C3C5CB" />
      </TouchableOpacity>
    </View>
  );
}