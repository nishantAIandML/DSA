#include <bits/stdc++.h>
using namespace std;
class Solution{
    public:
    /*void spiral_traversal(vector<vector<int>>&mat){
        int r=mat.size();
        int c=mat[0].size();
        if(r==1||c==1){
            for(int i=0;i<r;i++){
                for(int j=0;j<c;j++){
                    cout<<mat[i][j]<<" ";
                }
            }
            return;
        }
        int r_up=0;
        int r_dw=r-1;
        int c_l=0;
        int c_r=c-1;
        int i=r_up;
        int j=c_l;
        while(!(r_up>r_dw && c_l>c_r)){
        while(j<=c_r){
            cout<<mat[i][j++]<<" ";
        }
        j--;
        r_up++;
        i++;
        if(r_up>r_dw){
            return;
        }
        while(i<=r_dw){
            cout<<mat[i++][j]<<" ";
        }
        i--;
        c_r--;
        j--;
        if(c_l>c_r){
            return;
        }
        while(j>=c_l){
            cout<<mat[i][j--]<<" ";
        }
        j++;
        r_dw--;
        i--;
        if(r_up>r_dw){
            return;
        }
        while(i>=r_up){
            cout<<mat[i--][j]<<" ";
        }
        c_l++;
        i=r_up;
        j=c_l;
    }
    }*/
    /*void great(int& a,int &b){
        if(a>b){
            cout<<a;
        }
        else{
            cout<<b;
        }
    }*/
// };
/*static bool comp(int &a,int &b){
    return a<b;
}*/
/*int majority(vector<int>&vec){
    int n=vec.size();
    int cnt=0;
    int candidate=-1;
    for(int i=0;i<n;i++){
        if(candidate==vec[i]){
            cnt++;
        }
        else{
            if(cnt==0){
                candidate=vec[i];
                cnt++;
            }
            else{
                cnt--;
            }
        }
    }
    return candidate;
}*/
public:
bool setBit(int a,int n){
    if(a&(1<<n)){
        return true;
    }
    return false;
}
public:
int maxXor(vector<int>&vec){
    sort(vec.begin(),vec.end());
    reverse(vec.begin(),vec.end());
    int ans=0;
    int ind=0;
    int patt;
    for(int i=31;i>=0;i--){
        if(!setBit(vec[ind],i)){
            patt=vec[ind];
            ind++;
            continue;
        }
        else{
            for(int i=ind;i<n;i++){
                if(){
                    
                }
            }
        }
    }
}
};
int main(){
    Solution s;
    cout<<s.setBit(3,1);
    // vector<int>vec={1,1};
    // cout<<majority(vec);
    /*int x=15;
    for(int i=0;i<4;i++){
        if(x&(1<<i)){
            cout<<"set"<<" ";
        }
        else{
            cout<<"not set";
        }
    }*/
    /*vector<int>vec={3,2,1};
    sort(vec.begin(),vec.end(),comp);
    for(int i:vec){
        cout<<i<<" ";
    }
    cout<<endl;
    int a=2;
    int b=3;
    s.great(a,b);*/
    /*vector<pair<int,int>> p;
    p.push_back({1,3});
    p.push_back({2,2});
    p.push_back({3,1});
    sort(p.begin(),p.end(),comp);
    for(int i=0;i<3;i++){
        cout<<p[i].first<<" "<<p[i].second<<endl;
    }*/
    // vector<vector<int>>vec={{1,2},{6,7},{1,2}};
    // s.spiral_traversal(vec);
}