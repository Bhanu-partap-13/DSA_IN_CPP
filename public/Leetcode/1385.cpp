class Solution {
public:
    int findTheDistanceValue(vector<int>& arr1, vector<int>& arr2, int d) {
        // in this question we have given a array in which we have to check if the subtraction of element of arr1 form each element from arr2 id > d if yes then we donot have to count any of the element, else we ahve to
        int count = 0;
        for(int i=0; i<arr1.size(); i++){
            bool found = true;
            for(int j = 0; j< arr2.size(); j++){
                if(abs(arr1[i] - arr2[j]) <= d){
                    found = false;
                    break;
                }
            }
            if(found) count++;
        }
    return count;
    }
};