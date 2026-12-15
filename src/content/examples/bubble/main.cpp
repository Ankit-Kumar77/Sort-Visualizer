#include <iostream>
#include <utility>
#include <vector>

void bubbleSort(std::vector<int>& a) {
    for (int end = static_cast<int>(a.size()) - 1; end > 0; end--) {
        bool swapped = false;
        for (int j = 0; j < end; j++) {
            if (a[j] > a[j + 1]) {
                std::swap(a[j], a[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    std::vector<int> values = {2, 3, 4, 5, 1};
    bubbleSort(values);
    for (int value : values) {
        std::cout << value << ' ';
    }
    std::cout << '\n';
}
